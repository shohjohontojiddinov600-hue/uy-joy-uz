import { NextRequest, NextResponse } from "next/server";
import { readSharedListings } from "@/lib/sharedListingsStore";
import { formatListingPrice, MOCK_LISTINGS } from "@/data/mockListings";
import { fetchActiveListings } from "@/lib/listingsApi";
import { Listing, ListingType } from "@/types/listing";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://uyjoy-uz-flax.vercel.app";

function getBotToken(): string {
  return process.env.TELEGRAM_BOT_TOKEN || "";
}

function normalizeText(text: string): string {
  return text
    .toLowerCase()
    .replace(/['‘’`ʻ]/g, "")
    .trim();
}

const MAIN_MENU_KEYBOARD = {
  keyboard: [
    [{ text: "🏠 Barcha e'lonlar" }, { text: "🔑 Ijara" }],
    [{ text: "🏢 Uy sotuv" }, { text: "🎓 Talabalar joyi" }],
    [{ text: "🔍 Qidirish" }, { text: "➕ E'lon joylash" }],
    [
      { text: "🌐 Saytni ochish", web_app: { url: SITE_URL } },
      { text: "📞 Aloqa" },
    ],
  ],
  resize_keyboard: true,
  is_persistent: true,
};

async function telegramApi(
  method: string,
  payload: Record<string, unknown>
): Promise<unknown> {
  const token = getBotToken();
  if (!token) return null;

  const res = await fetch(`https://api.telegram.org/bot${token}/${method}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  return res.json();
}

async function getAllListings(): Promise<Listing[]> {
  let shared: Listing[] = [];
  try {
    shared = (await readSharedListings()).filter((l) => l.status === "active");
  } catch {
    // ignore
  }

  let dbListings: Listing[] = [];
  try {
    dbListings = await fetchActiveListings();
  } catch {
    // Fallback to MOCK_LISTINGS
  }

  return [...shared, ...dbListings, ...MOCK_LISTINGS];
}

function formatListingsMessage(
  items: Listing[],
  title: string,
  offset: number,
  total: number
): string {
  if (items.length === 0) {
    return `😔 <b>${title}</b> bo'yicha e'lon topilmadi.\n\nBoshqa kalit so'z (masalan: <i>Toshkent</i>, <i>Namangan</i>, <i>2 xona</i>, <i>KIUT</i>) yozib ko'ring.`;
  }

  const lines = items.map((item, idx) => {
    const num = offset + idx + 1;
    const badge =
      item.category === "sale"
        ? "🏢 Sotuv"
        : item.category === "rent"
        ? "🔑 Ijara"
        : "🎓 Talabalar";
    const info =
      item.category === "student_dorm"
        ? `${item.available_spots ?? 1} ta joy bor`
        : `${item.rooms} xonali • ${item.area_sqm} m²`;
    const location = item.district
      ? `${item.city}, ${item.district}`
      : item.city;

    return [
      `<b>${num}. ${item.title}</b>`,
      `${badge} | 💰 <b>${formatListingPrice(item)}</b>`,
      `📐 ${info} | 📍 ${location}`,
      item.nearUniversity ? `🎓 ${item.nearUniversity}` : null,
      `📞 ${item.contact_phone} | <a href="${SITE_URL}/listings/${item.id}">Batafsil →</a>`,
    ]
      .filter(Boolean)
      .join("\n");
  });

  return `<b>${title}</b> (${offset + 1}–${offset + items.length} / ${total} ta)\n\n${lines.join("\n\n")}`;
}

function buildListingsInlineKeyboard(
  items: Listing[],
  categoryKey: string,
  offset: number,
  total: number
) {
  const rows: Record<string, unknown>[][] = [];

  // Har bir e'lon uchun tez ochish tugmasi
  const linkRow = items.slice(0, 3).map((item, idx) => ({
    text: `🔎 #${offset + idx + 1}`,
    url: `${SITE_URL}/listings/${item.id}`,
  }));
  if (linkRow.length > 0) rows.push(linkRow);

  // Sahifalash tugmalari
  const navRow: Record<string, unknown>[] = [];
  if (offset > 0) {
    navRow.push({
      text: "⬅️ Oldingi",
      callback_data: `cat:${categoryKey}:${Math.max(0, offset - 5)}`,
    });
  }
  if (offset + 5 < total) {
    navRow.push({
      text: "Keyingi ➡️",
      callback_data: `cat:${categoryKey}:${offset + 5}`,
    });
  }
  if (navRow.length > 0) rows.push(navRow);

  rows.push([
    { text: "🌐 Saytda ochish", web_app: { url: SITE_URL } },
    {
      text: "➕ E'lon joylash",
      web_app: { url: `${SITE_URL}/create-listing` },
    },
  ]);

  return { inline_keyboard: rows };
}

async function sendCategoryListings(
  chatId: number,
  categoryKey: "all" | ListingType,
  offset = 0
) {
  const all = await getAllListings();
  const filtered =
    categoryKey === "all"
      ? all
      : all.filter((item) => item.category === categoryKey);

  const pageItems = filtered.slice(offset, offset + 5);
  const title =
    categoryKey === "sale"
      ? "🏢 Sotiladigan uy va kvartiralar"
      : categoryKey === "rent"
      ? "🔑 Ijara kvartiralar"
      : categoryKey === "student_dorm"
      ? "🎓 Talabalar yotoqxonasi va joylar"
      : "🏠 Barcha dolzarb e'lonlar";

  await telegramApi("sendMessage", {
    chat_id: chatId,
    text: formatListingsMessage(pageItems, title, offset, filtered.length),
    parse_mode: "HTML",
    disable_web_page_preview: true,
    reply_markup: buildListingsInlineKeyboard(
      pageItems,
      categoryKey,
      offset,
      filtered.length
    ),
  });
}

async function handleTextMessage(chatId: number, text: string, firstName: string) {
  const trimmed = text.trim();

  if (trimmed === "/start" || trimmed === "/menu") {
    await telegramApi("sendMessage", {
      chat_id: chatId,
      text:
        `Assalomu alaykum, <b>${firstName}</b>! 👋\n\n` +
        `<b>Uy Joy</b> rasmiy Telegram botiga xush kelibsiz!\n` +
        `Bu yerda O'zbekistonning barcha <b>14 ta hududi</b> bo'yicha <b>540+</b> uy sotuv, kvartira ijarasi va talabalar yotoqxonasi e'lonlarini topishingiz mumkin.\n\n` +
        `👇 Quyidagi menyudan bo'limni tanlang yoki shahar/tuman nomini yozing (masalan: <i>Toshkent 2 xona</i>):`,
      parse_mode: "HTML",
      reply_markup: MAIN_MENU_KEYBOARD,
    });
    return;
  }

  if (trimmed === "/uy_sotuv" || trimmed === "🏢 Uy sotuv") {
    await sendCategoryListings(chatId, "sale", 0);
    return;
  }

  if (trimmed === "/ijara" || trimmed === "🔑 Ijara") {
    await sendCategoryListings(chatId, "rent", 0);
    return;
  }

  if (trimmed === "/talabalar" || trimmed === "🎓 Talabalar joyi") {
    await sendCategoryListings(chatId, "student_dorm", 0);
    return;
  }

  if (trimmed === "🏠 Barcha e'lonlar") {
    await sendCategoryListings(chatId, "all", 0);
    return;
  }

  if (trimmed === "/qidirish" || trimmed === "🔍 Qidirish") {
    await telegramApi("sendMessage", {
      chat_id: chatId,
      text:
        `🔍 <b>Tezkor qidiruv</b>\n\n` +
        `Shahar, tuman, OTM yoki xonalar sonini yozib yuboring.\n` +
        `Masalan:\n• <code>Toshkent 2 xona</code>\n• <code>Namangan talabalar</code>\n• <code>Chilonzor ijara</code>\n• <code>Samarqand</code>`,
      parse_mode: "HTML",
      reply_markup: MAIN_MENU_KEYBOARD,
    });
    return;
  }

  if (trimmed === "➕ E'lon joylash") {
    await telegramApi("sendMessage", {
      chat_id: chatId,
      text: `➕ <b>Yangi e'lon joylash</b>\n\nUy sotish, kvartira ijarasi yoki talabalar uchun joy e'lonini to'g'ridan-to'g'ri saytimizda joylang:`,
      parse_mode: "HTML",
      reply_markup: {
        inline_keyboard: [
          [
            {
              text: "➕ E'lon joylash sahifasini ochish",
              web_app: { url: `${SITE_URL}/create-listing` },
            },
          ],
          [{ text: "🌐 Brauzerda ochish", url: `${SITE_URL}/create-listing` }],
        ],
      },
    });
    return;
  }

  if (trimmed === "/sayt" || trimmed === "🌐 Saytni ochish") {
    await telegramApi("sendMessage", {
      chat_id: chatId,
      text: `🌐 <b>Uy Joy — Rasmiy veb-platforma</b>\n\nBarcha e'lonlar, filtrlar, sevimlilar va shaxsiy kabinet:`,
      parse_mode: "HTML",
      reply_markup: {
        inline_keyboard: [
          [{ text: "📱 Ilovani ochish (Web App)", web_app: { url: SITE_URL } }],
          [{ text: "🔗 Saytga o'tish", url: SITE_URL }],
        ],
      },
    });
    return;
  }

  if (trimmed === "/aloqa" || trimmed === "📞 Aloqa") {
    await telegramApi("sendMessage", {
      chat_id: chatId,
      text:
        `📞 <b>Qo'llab-quvvatlash va Aloqa</b>\n\n` +
        `🌐 Sayt: ${SITE_URL}\n` +
        `🤖 Bot: @UyJoy_sotuv_bot\n\n` +
        `Savol va takliflar bo'yicha sayt orqali yoki e'lon egasi raqamiga to'g'ridan-to'g'ri murojaat qilishingiz mumkin.`,
      parse_mode: "HTML",
      reply_markup: MAIN_MENU_KEYBOARD,
    });
    return;
  }

  // Qidiruv matni bo'yicha e'lonlarni topish
  const all = await getAllListings();
  const terms = normalizeText(trimmed).split(/\s+/).filter(Boolean);
  const matched = all.filter((item) => {
    const catWords =
      item.category === "sale"
        ? "sotuv sotiladi uy kvartira"
        : item.category === "rent"
        ? "ijara kvartira oilaviy"
        : "talabalar yotoqxona sheriklik joy";
    const haystack = normalizeText(
      [
        item.title,
        item.city,
        item.district,
        item.address || "",
        item.nearUniversity || "",
        `${item.rooms} xona xonali`,
        catWords,
      ].join(" ")
    );
    return terms.every((t) => haystack.includes(t));
  });

  const pageItems = matched.slice(0, 5);
  await telegramApi("sendMessage", {
    chat_id: chatId,
    text: formatListingsMessage(
      pageItems,
      `🔍 "${trimmed}" bo'yicha natijalar`,
      0,
      matched.length
    ),
    parse_mode: "HTML",
    disable_web_page_preview: true,
    reply_markup: {
      inline_keyboard: [
        ...pageItems.slice(0, 3).map((item, idx) => [
          {
            text: `🔎 #${idx + 1} ${item.city} — ${formatListingPrice(item)}`,
            url: `${SITE_URL}/listings/${item.id}`,
          },
        ]),
        [{ text: "🌐 Barchasini saytda ko'rish", web_app: { url: SITE_URL } }],
      ],
    },
  });
}

export async function GET() {
  return NextResponse.json({
    ok: true,
    bot: "@UyJoy_sotuv_bot",
    site: SITE_URL,
  });
}

export async function POST(request: NextRequest) {
  try {
    const update = (await request.json()) as {
      message?: {
        chat?: { id: number };
        from?: { first_name?: string };
        text?: string;
      };
      callback_query?: {
        id: string;
        data?: string;
        message?: { chat?: { id: number } };
      };
    };

    if (update.message?.chat?.id && update.message.text) {
      await handleTextMessage(
        update.message.chat.id,
        update.message.text,
        update.message.from?.first_name || "Mehmon"
      );
    } else if (update.callback_query?.id) {
      await telegramApi("answerCallbackQuery", {
        callback_query_id: update.callback_query.id,
      });

      const data = update.callback_query.data || "";
      const chatId = update.callback_query.message?.chat?.id;
      if (chatId && data.startsWith("cat:")) {
        const [, categoryKey, offsetStr] = data.split(":");
        const offset = Math.max(0, Number(offsetStr) || 0);
        await sendCategoryListings(
          chatId,
          (categoryKey as "all" | ListingType) || "all",
          offset
        );
      }
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Telegram webhook error:", err);
    return NextResponse.json({ ok: true });
  }
}

