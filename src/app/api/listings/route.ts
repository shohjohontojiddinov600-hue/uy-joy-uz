import { NextRequest, NextResponse } from "next/server";
import {
  readSharedListings,
  writeSharedListings,
} from "@/lib/sharedListingsStore";
import { Listing } from "@/types/listing";

export async function GET() {
  const items = await readSharedListings();
  return NextResponse.json({
    listings: items.filter((item) => item.status === "active"),
  });
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as Listing;
    if (!body?.id || !body?.title) {
      return NextResponse.json(
        { error: "E'lon ma'lumotlari to'liq emas." },
        { status: 400 }
      );
    }

    const current = await readSharedListings();
    const next = [body, ...current.filter((item) => item.id !== body.id)].slice(
      0,
      200
    );
    await writeSharedListings(next);

    return NextResponse.json({ ok: true, listing: body });
  } catch {
    return NextResponse.json(
      { error: "E'lonni saqlashda xatolik." },
      { status: 500 }
    );
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const body = (await request.json()) as Partial<Listing> & { id?: string };
    if (!body?.id) {
      return NextResponse.json({ error: "ID kerak." }, { status: 400 });
    }

    const current = await readSharedListings();
    const next = current.map((item) =>
      item.id === body.id ? { ...item, ...body } : item
    );
    await writeSharedListings(next);

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "E'lonni yangilashda xatolik." },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const id = request.nextUrl.searchParams.get("id");
    if (!id) {
      return NextResponse.json({ error: "ID kerak." }, { status: 400 });
    }

    const current = await readSharedListings();
    const next = current.filter((item) => item.id !== id);
    await writeSharedListings(next);

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "E'lonni o'chirishda xatolik." },
      { status: 500 }
    );
  }
}
