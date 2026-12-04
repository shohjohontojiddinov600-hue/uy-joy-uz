import { NextRequest, NextResponse } from "next/server";
import {
  generateFiveDigitOtp,
  isValidUzbekPhone,
  saveOtpCode,
  sendSmsViaEskiz,
} from "@/lib/otpService";
import { sanitizeText } from "@/lib/validation";

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as {
      phone?: string;
      fullName?: string;
    };

    const rawPhone = String(body.phone || "").replace(/\s+/g, "");
    const fullName = sanitizeText(String(body.fullName || ""));

    if (fullName.length < 2) {
      return NextResponse.json(
        { error: "Iltimos, ism va familiyangizni kiriting." },
        { status: 400 }
      );
    }

    if (!isValidUzbekPhone(rawPhone)) {
      return NextResponse.json(
        {
          error:
            "Telefon raqami O'zbekiston formatida (+998XXXXXXXXX) bo'lishi kerak.",
        },
        { status: 400 }
      );
    }

    const code = generateFiveDigitOtp();
    await saveOtpCode(rawPhone, code);
    const smsResult = await sendSmsViaEskiz(rawPhone, code);

    return NextResponse.json({
      ok: true,
      testMode: smsResult.testMode,
      ...(smsResult.testMode ? { devCode: code } : {}),
    });
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error
            ? err.message
            : "SMS-kod yuborishda xatolik yuz berdi.",
      },
      { status: 500 }
    );
  }
}

