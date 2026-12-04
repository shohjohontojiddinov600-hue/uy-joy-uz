import crypto from "crypto";
import { promises as fs } from "fs";
import os from "os";
import path from "path";
import { isSupabaseConfigured, supabase } from "@/lib/supabase";

interface OtpRecord {
  id: string;
  phone: string;
  code: string;
  expires_at: string;
  verified: boolean;
  created_at: string;
}

const OTP_STORE_PATH = path.join(os.tmpdir(), "uyjoy-otp-codes.json");

const globalForOtp = globalThis as unknown as {
  __uyjoyOtpStore?: OtpRecord[];
  __eskizToken?: { token: string; expiresAt: number };
};

async function readLocalOtpStore(): Promise<OtpRecord[]> {
  if (globalForOtp.__uyjoyOtpStore) {
    return globalForOtp.__uyjoyOtpStore;
  }
  try {
    const raw = await fs.readFile(OTP_STORE_PATH, "utf-8");
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      globalForOtp.__uyjoyOtpStore = parsed as OtpRecord[];
      return globalForOtp.__uyjoyOtpStore;
    }
  } catch {
    // ignore
  }
  globalForOtp.__uyjoyOtpStore = [];
  return [];
}

async function writeLocalOtpStore(records: OtpRecord[]): Promise<void> {
  globalForOtp.__uyjoyOtpStore = records;
  try {
    await fs.writeFile(OTP_STORE_PATH, JSON.stringify(records), "utf-8");
  } catch {
    // ignore
  }
}

export function isValidUzbekPhone(phone: string): boolean {
  return /^\+998\d{9}$/.test(phone);
}

export function generateFiveDigitOtp(): string {
  return String(Math.floor(10000 + Math.random() * 90000));
}

export async function saveOtpCode(phone: string, code: string): Promise<void> {
  const now = new Date();
  const expiresAt = new Date(now.getTime() + 3 * 60 * 1000).toISOString();

  if (isSupabaseConfigured && supabase) {
    const { error } = await supabase.from("otp_codes").insert({
      phone,
      code,
      expires_at: expiresAt,
      verified: false,
    });
    if (!error) return;
  }

  const current = await readLocalOtpStore();
  const next: OtpRecord[] = [
    {
      id: crypto.randomUUID(),
      phone,
      code,
      expires_at: expiresAt,
      verified: false,
      created_at: now.toISOString(),
    },
    ...current.filter(
      (r) => new Date(r.expires_at).getTime() > Date.now() - 60_000
    ),
  ].slice(0, 500);

  await writeLocalOtpStore(next);
}

export async function verifyStoredOtpCode(
  phone: string,
  code: string
): Promise<boolean> {
  const nowIso = new Date().toISOString();

  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase
      .from("otp_codes")
      .select("*")
      .eq("phone", phone)
      .eq("verified", false)
      .gt("expires_at", nowIso)
      .order("created_at", { ascending: false })
      .limit(1)
      .maybeSingle();

    if (!error && data) {
      if (data.code !== code) return false;
      await supabase
        .from("otp_codes")
        .update({ verified: true })
        .eq("id", data.id);
      return true;
    }
  }

  const current = await readLocalOtpStore();
  const latest = current.find(
    (r) =>
      r.phone === phone &&
      !r.verified &&
      new Date(r.expires_at).getTime() > Date.now()
  );

  if (!latest || latest.code !== code) {
    return false;
  }

  const updated = current.map((r) =>
    r.id === latest.id ? { ...r, verified: true } : r
  );
  await writeLocalOtpStore(updated);
  return true;
}

async function getEskizToken(): Promise<string | null> {
  const email = process.env.ESKIZ_EMAIL?.trim();
  const password = process.env.ESKIZ_PASSWORD?.trim();
  if (!email || !password) return null;

  if (
    globalForOtp.__eskizToken &&
    globalForOtp.__eskizToken.expiresAt > Date.now() + 60_000
  ) {
    return globalForOtp.__eskizToken.token;
  }

  const formData = new FormData();
  formData.append("email", email);
  formData.append("password", password);

  const res = await fetch("https://notify.eskiz.uz/api/auth/login", {
    method: "POST",
    body: formData,
  });

  if (!res.ok) {
    throw new Error("Eskiz.uz hisobiga ulanib bo'lmadi.");
  }

  const json = (await res.json()) as { data?: { token?: string } };
  const token = json?.data?.token;
  if (!token) {
    throw new Error("Eskiz.uz tokeni olinmadi.");
  }

  globalForOtp.__eskizToken = {
    token,
    expiresAt: Date.now() + 20 * 24 * 60 * 60 * 1000,
  };
  return token;
}

export async function sendSmsViaEskiz(
  phone: string,
  code: string
): Promise<{ sent: boolean; testMode: boolean }> {
  const message = `Uy Joy platformasiga kirish kodi: ${code}. Kodni hech kimga bermang!`;
  const token = await getEskizToken();

  if (!token) {
    console.log(`[UY JOY TEST SMS] ${phone} -> ${message}`);
    return { sent: false, testMode: true };
  }

  const formData = new FormData();
  formData.append("mobile_phone", phone.replace("+", ""));
  formData.append("message", message);
  formData.append("from", process.env.ESKIZ_FROM || "4546");

  const res = await fetch("https://notify.eskiz.uz/api/message/sms/send", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: formData,
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Eskiz.uz SMS yuborishda xatolik: ${errText}`);
  }

  return { sent: true, testMode: false };
}

export function createSessionToken(payload: {
  id: string;
  full_name: string;
  phone_number: string;
}): string {
  const secret =
    process.env.AUTH_SESSION_SECRET || "uyjoy-default-session-secret";
  const data = Buffer.from(
    JSON.stringify({
      ...payload,
      iat: Date.now(),
    })
  ).toString("base64url");
  const sig = crypto
    .createHmac("sha256", secret)
    .update(data)
    .digest("base64url");
  return `${data}.${sig}`;
}

