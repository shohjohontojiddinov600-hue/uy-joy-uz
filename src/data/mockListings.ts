import { Listing } from "@/types/listing";

export const UZBEKISTAN_REGIONS: Record<string, string[]> = {
  "Barchasi": ["Barcha tumanlar"],
  "Toshkent shahri": [
    "Chilonzor",
    "Yunusobod",
    "Mirzo Ulug'bek",
    "Shayxontohur",
    "Sergeli",
    "Yakkasaroy",
    "Olmazor",
    "Uchtepa",
    "Mirobod",
    "Yashnobod",
    "Bektemir",
    "Yangihayot",
  ],
  "Toshkent viloyati": [
    "Nurafshon",
    "Chirchiq",
    "Olmaliq",
    "Angren",
    "Bekobod",
    "Yangiyo'l",
    "Qibray",
    "Zangiota",
    "Bo'stonliq",
  ],
  "Namangan viloyati": [
    "Namangan shahri",
    "Yangi Namangan",
    "Davlatobod",
    "Chust",
    "Pop",
    "Kosonsoy",
    "To'raqo'rg'on",
    "Uchqo'rg'on",
    "Uychi",
    "Chortoq",
  ],
  "Andijon viloyati": [
    "Andijon shahri",
    "Asaka",
    "Shahrixon",
    "Xonobod",
    "Qo'rg'ontepa",
    "Baliqchi",
    "Marhamat",
  ],
  "Farg'ona viloyati": [
    "Farg'ona shahri",
    "Qo'qon",
    "Marg'ilon",
    "Quvasoy",
    "Rishton",
    "Beshariq",
    "Oltiariq",
  ],
  "Samarqand viloyati": [
    "Samarqand shahri",
    "Urgut",
    "Kattaqo'rg'on",
    "Bulung'ur",
    "Jomboy",
    "Pastdarg'om",
  ],
  "Buxoro viloyati": [
    "Buxoro shahri",
    "Kogon",
    "G'ijduvon",
    "Vobkent",
    "Romitan",
    "Qorako'l",
  ],
  "Xorazm viloyati": [
    "Urganch shahri",
    "Xiva",
    "Hazorasp",
    "Xonqa",
    "Shovot",
    "Gurlan",
  ],
  "Qashqadaryo viloyati": [
    "Qarshi shahri",
    "Shahrisabz",
    "Kitob",
    "Koson",
    "Muborak",
    "G'uzor",
  ],
  "Surxondaryo viloyati": [
    "Termiz shahri",
    "Denov",
    "Boysun",
    "Sherobod",
    "Jarqo'rg'on",
    "Qumqo'rg'on",
  ],
  "Jizzax viloyati": [
    "Jizzax shahri",
    "Zomin",
    "G'allaorol",
    "Do'stlik",
    "Paxtakor",
    "Forish",
  ],
  "Sirdaryo viloyati": [
    "Guliston shahri",
    "Yangiyer",
    "Shirin",
    "Sirdaryo tumani",
    "Boyovut",
  ],
  "Navoiy viloyati": [
    "Navoiy shahri",
    "Zarafshon",
    "Uchquduq",
    "Karmana",
    "Qiziltepa",
    "Nurota",
  ],
  "Qoraqalpog'iston": [
    "Nukus shahri",
    "Qo'ng'irot",
    "Xo'jayli",
    "Beruniy",
    "To'rtko'l",
    "Mo'ynoq",
  ],
};

export const CITIES = Object.keys(UZBEKISTAN_REGIONS);

export const ROOM_OPTIONS = [
  { label: "Barchasi", value: "all" },
  { label: "1 xona", value: "1" },
  { label: "2 xona", value: "2" },
  { label: "3 xona", value: "3" },
  { label: "4+ xona", value: "4+" },
];

export const AMENITIES_OPTIONS = [
  "Wi-Fi",
  "Mebel",
  "Muzlatkich",
  "Issiq suv",
  "Kir yuvish mashinasi",
  "Konditsioner",
  "Avtoturargoh",
  "Televizor",
  "24/7 Xavfsizlik",
];

export const BASE_MOCK_LISTINGS: Listing[] = [
  {
    id: "uy-101",
    title: "Yangi qurilgan zamonaviy 3 xonali kvartira",
    category: "sale",
    price: 118000,
    currency: "USD",
    city: "Toshkent",
    district: "Mirzo Ulug'bek tumani",
    address: "Toshkent, Mirzo Ulug'bek tumani, Buyuk Ipak Yo'li",
    area_sqm: 92,
    rooms: 3,
    floor: "7 / 12 qavat",
    isVerified: true,
    status: "active",
    contact_phone: "+998 90 123 45 67",
    images: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1000&q=80",
    ],
    description:
      "Metro bekatiga 5 daqiqalik masofada joylashgan, yevro ta'mirli, barcha mebel va maishiy texnikalari bilan sotiladigan keng 3 xonali xonadon. Kadastr hujjatlari tayyor.",
    amenities: ["Kadastr tayyor", "Mebel", "Konditsioner", "Avtoturargoh"],
  },
  {
    id: "uy-102",
    title: "Chilonzorda shinam 2 xonali oilaviy kvartira",
    category: "rent",
    price: 550,
    currency: "USD",
    pricePeriod: "oyiga",
    city: "Toshkent",
    district: "Chilonzor tumani",
    address: "Toshkent, Chilonzor tumani, 9-kvartal",
    area_sqm: 64,
    rooms: 2,
    floor: "4 / 9 qavat",
    isVerified: true,
    status: "active",
    contact_phone: "+998 93 456 78 90",
    images: [
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1000&q=80",
    ],
    description:
      "Uzoq muddatga oila yoki tartibli ijarachilar uchun barcha sharoitlarga ega 2 xonali kvartira. Konditsioner, kir yuvish mashinasi, Wi-Fi va isitish tizimi mavjud.",
    amenities: ["Wi-Fi", "Konditsioner", "Kir yuvish mashinasi", "Mebel"],
  },
  {
    id: "uy-103",
    title: "Talabalar shaharchasi yonida zamonaviy yotoqxona o'rni",
    category: "student_dorm",
    price: 1100000,
    currency: "UZS",
    pricePeriod: "oyiga",
    city: "Toshkent",
    district: "Olmazor tumani",
    address: "Toshkent, Olmazor tumani, Talabalar ko'chasi, 14",
    area_sqm: 24,
    rooms: 1,
    floor: "2 / 4 qavat",
    student_gender: "boys",
    available_spots: 3,
    isVerified: true,
    status: "active",
    contact_phone: "+998 99 777 11 22",
    nearUniversity: "O'zMU va TDTU (5 daqiqa piyoda)",
    images: [
      "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=1000&q=80",
    ],
    description:
      "Talabalar uchun barcha qulayliklarga ega xususiy yotoqxona: tezkor Wi-Fi, dars qilish zonasi, umumiy oshxona, kir yuvish xonasi va 24/7 xavfsizlik tizimi.",
    amenities: ["Wi-Fi", "Kir yuvish mashinasi", "24/7 Xavfsizlik", "Mebel"],
  },
  {
    id: "uy-104",
    title: "Samarqand markazida keng 4 xonali xonadon",
    category: "sale",
    price: 95000,
    currency: "USD",
    city: "Samarqand",
    district: "Shohrux ko'chasi",
    address: "Samarqand shahri, Shohrux ko'chasi, 42-uy",
    area_sqm: 135,
    rooms: 4,
    floor: "3 / 7 qavat",
    isVerified: true,
    status: "active",
    contact_phone: "+998 91 555 33 44",
    images: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1000&q=80",
    ],
    description:
      "Katta oilalar uchun mo'ljallangan 4 xonali hashamatli kvartira. 2 ta sanuzel, keng balkon, maktab va bog'cha shundoqqina uyning yonida.",
    amenities: ["Mebel", "Konditsioner", "Avtoturargoh", "Televizor"],
  },
  {
    id: "uy-105",
    title: "NamDU talabalari uchun qulay 2 xonali ijara uy",
    category: "student_dorm",
    price: 950000,
    currency: "UZS",
    pricePeriod: "oyiga / kishi",
    city: "Namangan",
    district: "Boburshoh ko'chasi",
    address: "Namangan shahri, Boburshoh ko'chasi, 18-uy",
    area_sqm: 58,
    rooms: 2,
    floor: "3 / 5 qavat",
    student_gender: "girls",
    available_spots: 2,
    isVerified: false,
    status: "active",
    contact_phone: "+998 94 321 98 76",
    nearUniversity: "NamDU (7 daqiqa piyoda)",
    images: [
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1000&q=80",
    ],
    description:
      "Talaba qizlar uchun alohida jihozlangan 2 xonali kvartira. Har bir talaba uchun alohida karavot, shkaf va yozuv stoli mavjud.",
    amenities: ["Wi-Fi", "Mebel", "Muzlatkich", "Kir yuvish mashinasi"],
  },
  {
    id: "uy-106",
    title: "Buxoro markazida ta'mirlangan 3 xonali kvartira",
    category: "rent",
    price: 4800000,
    currency: "UZS",
    pricePeriod: "oyiga",
    city: "Buxoro",
    district: "Ibn Sino ko'chasi",
    address: "Buxoro shahri, Ibn Sino ko'chasi, 9-uy",
    area_sqm: 85,
    rooms: 3,
    floor: "5 / 9 qavat",
    isVerified: true,
    status: "active",
    contact_phone: "+998 97 888 22 11",
    images: [
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1616137466211-f939a420be84?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=1000&q=80",
    ],
    description:
      "Markaziy bog' yaqinida joylashgan, shinam va yorug' 3 xonali kvartira. Toza pod'ezd, tinch qo'shnilar, barcha zamonaviy maishiy texnikalar bilan.",
    amenities: ["Mebel", "Konditsioner", "Televizor", "Muzlatkich"],
  },
];

const SALE_IMAGES = [
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=900&q=80",
];

const RENT_IMAGES = [
  "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1616137466211-f939a420be84?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=900&q=80",
];

const STUDENT_IMAGES = [
  "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80",
];

const REGION_UNIVERSITIES: Record<string, string[]> = {
  "Toshkent shahri": ["O'zMU", "TDTU", "TATU", "KIUT", "TDYU", "INHA"],
  "Toshkent viloyati": ["ChDPU", "TDAU", "Olmaliq filiali"],
  "Namangan viloyati": ["NamDU", "NamMTI", "NamMQI"],
  "Andijon viloyati": ["ADU", "AndMI", "ADTI"],
  "Farg'ona viloyati": ["FarDU", "FarPI", "TATU Farg'ona"],
  "Samarqand viloyati": ["SamDU", "SamDTU", "SamISI"],
  "Buxoro viloyati": ["BuxDU", "BuxDTI", "BuxMTI"],
  "Xorazm viloyati": ["UrDU", "TTA Urganch"],
  "Qashqadaryo viloyati": ["QarDU", "QarMII"],
  "Surxondaryo viloyati": ["TerDU", "TTA Termiz"],
  "Jizzax viloyati": ["JDPU", "JizPI"],
  "Sirdaryo viloyati": ["GulDU"],
  "Navoiy viloyati": ["NavDPI", "NDKTU"],
  "Qoraqalpog'iston": ["QQDU", "NDPI"],
};

const SALE_TITLES = [
  "Yangi qurilgan zamonaviy kvartira",
  "Yevro ta'mirli shinam xonadon",
  "Kadastrli tayyor keng kvartira",
  "Markazda joylashgan hashamatli uy",
  "Shinam hovli va bog'li xonadon",
  "Metro va bekatga yaqin yangi uy",
];

const RENT_TITLES = [
  "Oilaviy uzoq muddatli ijara kvartira",
  "Barcha sharoitli toza xonadon ijaraga",
  "Yangi ta'mirlangan shinam ijara uy",
  "Mebel va texnikali qulay kvartira",
  "Markazda tinch va yorug' xonadon",
];

const STUDENT_TITLES = [
  "Talabalar uchun qulay yotoqxona o'rni",
  "OTM yaqinida talabalarga sheriklikka joy",
  "Talaba yigit-qizlar uchun jihozlangan xona",
  "Wi-Fi va barcha qulaylikli talabalar uyi",
  "Universitetga piyoda 5 daqiqalik yotoqxona",
];

function generateExtraListings(count: number): Listing[] {
  const regionEntries = Object.entries(UZBEKISTAN_REGIONS).filter(
    ([region]) => region !== "Barchasi"
  );
  const categories: Listing["category"][] = ["sale", "rent", "student_dorm"];
  const genders: ("boys" | "girls" | "any")[] = ["boys", "girls", "any"];
  const phones = ["90", "91", "93", "94", "95", "97", "99", "88", "77"];

  const result: Listing[] = [];
  const baseTime = new Date("2026-12-02T12:00:00.000Z").getTime();

  for (let i = 0; i < count; i++) {
    const category = categories[i % categories.length];
    const [city, districts] = regionEntries[i % regionEntries.length];
    const district = districts[(i * 3) % districts.length];
    const rooms = category === "student_dorm" ? 1 + (i % 3) : 1 + (i % 5);
    const floorNum = 1 + (i % 12);
    const totalFloors = Math.max(floorNum + 1, 5 + (i % 12));
    const hoursAgo = 1 + (i % 72);
    const createdAt = new Date(baseTime - hoursAgo * 3_600_000).toISOString();

    const phoneCode = phones[i % phones.length];
    const n1 = String(100 + ((i * 17) % 900));
    const n2 = String(10 + ((i * 13) % 90));
    const n3 = String(10 + ((i * 7) % 90));
    const contactPhone = `+998 ${phoneCode} ${n1} ${n2} ${n3}`;

    if (category === "sale") {
      const priceUsd = 28000 + ((i * 4500) % 145000);
      const area = 42 + rooms * 18 + (i % 20);
      const title = `${district}da ${rooms} xonali ${SALE_TITLES[i % SALE_TITLES.length].toLowerCase()}`;
      const imgStart = i % SALE_IMAGES.length;
      const images = [
        SALE_IMAGES[imgStart],
        SALE_IMAGES[(imgStart + 1) % SALE_IMAGES.length],
        SALE_IMAGES[(imgStart + 2) % SALE_IMAGES.length],
      ];

      result.push({
        id: `uy-${107 + i}`,
        title,
        category: "sale",
        price: priceUsd,
        currency: "USD",
        city,
        district,
        address: `${city}, ${district}, ${10 + (i % 85)}-uy`,
        area_sqm: area,
        rooms,
        floor: `${floorNum} / ${totalFloors} qavat`,
        isVerified: i % 3 !== 0,
        status: "active",
        created_at: createdAt,
        contact_phone: contactPhone,
        images,
        description: `${city}, ${district} hududida joylashgan, barcha hujjatlari va kadastri tayyor ${rooms} xonali zamonaviy xonadon. Maktab, bog'cha va do'konlarga yaqin.`,
        amenities: ["Kadastr tayyor", "Mebel", "Konditsioner", "Issiq suv"],
      });
    } else if (category === "rent") {
      const isUsd = i % 2 === 0;
      const price = isUsd
        ? 250 + ((i * 45) % 650)
        : 2200000 + ((i * 350000) % 5500000);
      const area = 38 + rooms * 15 + (i % 15);
      const title = `${district}da ${rooms} xonali ${RENT_TITLES[i % RENT_TITLES.length].toLowerCase()}`;
      const imgStart = i % RENT_IMAGES.length;
      const images = [
        RENT_IMAGES[imgStart],
        RENT_IMAGES[(imgStart + 1) % RENT_IMAGES.length],
        RENT_IMAGES[(imgStart + 2) % RENT_IMAGES.length],
      ];

      result.push({
        id: `uy-${107 + i}`,
        title,
        category: "rent",
        price,
        currency: isUsd ? "USD" : "UZS",
        pricePeriod: "oyiga",
        city,
        district,
        address: `${city}, ${district}, ${5 + (i % 60)}-uy`,
        area_sqm: area,
        rooms,
        floor: `${floorNum} / ${totalFloors} qavat`,
        isVerified: i % 2 === 0,
        status: "active",
        created_at: createdAt,
        contact_phone: contactPhone,
        images,
        description: `${district}da uzoq muddatga oila yoki tartibli ijarachilar uchun barcha sharoitlari bor ${rooms} xonali kvartira. Wi-Fi, muzlatkich va kir yuvish mashinasi mavjud.`,
        amenities: ["Wi-Fi", "Mebel", "Muzlatkich", "Kir yuvish mashinasi", "Issiq suv"],
      });
    } else {
      const univList = REGION_UNIVERSITIES[city] || ["OTM"];
      const univ = univList[i % univList.length];
      const walkMin = 3 + (i % 12);
      const spots = 1 + (i % 5);
      const gender = genders[i % genders.length];
      const priceUzs = 650000 + ((i * 100000) % 1100000);
      const area = 18 + spots * 6 + (i % 12);
      const title = `${univ} yaqinida ${STUDENT_TITLES[i % STUDENT_TITLES.length].toLowerCase()}`;
      const imgStart = i % STUDENT_IMAGES.length;
      const images = [
        STUDENT_IMAGES[imgStart],
        STUDENT_IMAGES[(imgStart + 1) % STUDENT_IMAGES.length],
        STUDENT_IMAGES[(imgStart + 2) % STUDENT_IMAGES.length],
      ];

      result.push({
        id: `uy-${107 + i}`,
        title,
        category: "student_dorm",
        price: priceUzs,
        currency: "UZS",
        pricePeriod: "oyiga / kishi",
        city,
        district,
        address: `${city}, ${district}, Talabalar massivi ${1 + (i % 40)}`,
        area_sqm: area,
        rooms,
        floor: `${1 + (i % 5)} / ${5 + (i % 4)} qavat`,
        student_gender: gender,
        available_spots: spots,
        with_owner: i % 4 === 0,
        nearUniversity: `${univ} (${walkMin} daqiqa piyoda)`,
        isVerified: i % 3 !== 1,
        status: "active",
        created_at: createdAt,
        contact_phone: contactPhone,
        images,
        description: `${univ} talabalari uchun ${district}da barcha sharoitlarga ega shinam yotoqxona / ijara joy. Tezkor Wi-Fi, dars qilish stoli, muzlatkich va issiq suv doimiy.`,
        amenities: ["Wi-Fi", "Mebel", "Muzlatkich", "Issiq suv", "Kir yuvish mashinasi"],
      });
    }
  }

  return result;
}

export const MOCK_LISTINGS: Listing[] = [
  ...BASE_MOCK_LISTINGS,
  ...generateExtraListings(540),
];

export function formatListingPrice(listing: Listing): string {
  if (listing.currency === "USD") {
    const formatted = listing.price.toLocaleString("en-US");
    return listing.pricePeriod
      ? `$${formatted} / ${listing.pricePeriod}`
      : `$${formatted}`;
  }
  const formatted = listing.price.toLocaleString("ru-RU").replace(/,/g, " ");
  return listing.pricePeriod
    ? `${formatted} so'm / ${listing.pricePeriod}`
    : `${formatted} so'm`;
}
