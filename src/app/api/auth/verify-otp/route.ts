import crypto from "crypto";
import { NextRequest, NextResponse } from "next/server";
import {
  createSessionToken,
  isValidUzbekPhone,
  verifyStoredOtpCode,
} from "@/lib/otpService";
import { isSupabaseConfigured, supabase } from "@/lib/supabase";
import { sanitizeText } from "@/lib/validation";

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as {
      phone?: string;
      code?: string;
      fullName?: string;
      formattedPhone?: string;
    };

    const rawPhone = String(body.phone || "").replace(/\s+/g, "");
    const code = String(body.code || "").replace(/\D/g, "");
    const fullName = sanitizeText(String(body.fullName || ""));
    const displayPhone = sanitizeText(String(body.formattedPhone || rawPhone));

    if (!isValidUzbekPhone(rawPhone) || code.length !== 5) {
      return NextResponse.json(
        { error: "Kod noto'g'ri yoki muddati tugagan" },
        { status: 400 }
      );
    }

    const isValid = await verifyStoredOtpCode(rawPhone, code);
    if (!isValid) {
      return NextResponse.json(
        { error: "Kod noto'g'ri yoki muddati tugagan" },
        { status: 400 }
      );
    }

    let userId = `phone-${rawPhone.replace("+", "")}`;
    let finalName = fullName || "Foydalanuvchi";
    let createdAt = new Date().toISOString();

    if (isSupabaseConfigured && supabase) {
      try {
        const { data: existingProfile } = await supabase
          .from("profiles")
          .select("id, full_name, created_at")
          .eq("phone", rawPhone)
          .maybeSingle();

        if (existingProfile) {
          userId = existingProfile.id;
          finalName = existingProfile.full_name || finalName;
          createdAt = existingProfile.created_at || createdAt;
        } else {
          const newProfileId = crypto.randomUUID();
          const { error: insertErr } = await supabase.from("profiles").insert({
            id: newProfileId,
            full_name: finalName,
            phone: rawPhone,
            phone_number: displayPhone,
          });
          if (!insertErr) {
            userId = newProfileId;
          }
        }
      } catch {
        // Supabase profiles RLS holatida fallback ID bilan davom etadi
      }
    }

    const user = {
      id: userId,
      full_name: finalName,
      phone_number: displayPhone,
      isDemo: false,
      created_at: createdAt,
    };

    const sessionToken = createSessionToken({
      id: user.id,
      full_name: user.full_name,
      phone_number: user.phone_number,
    });

    const response = NextResponse.json({
      ok: true,
      user,
    });

    response.cookies.set("uyjoy_session", sessionToken, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 30,
    });

    return response;
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error
            ? err.message
            : "Tasdiqlashda xatolik yuz berdi.",
      },
      { status: 500 }
    );
  }
}

