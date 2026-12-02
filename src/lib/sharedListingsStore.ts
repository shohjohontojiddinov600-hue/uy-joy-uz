import { promises as fs } from "fs";
import os from "os";
import path from "path";
import { Listing } from "@/types/listing";

const STORE_PATH = path.join(os.tmpdir(), "uyjoy-shared-listings.json");

const globalForListings = globalThis as unknown as {
  __uyjoySharedListings?: Listing[];
};

export async function readSharedListings(): Promise<Listing[]> {
  if (globalForListings.__uyjoySharedListings) {
    return globalForListings.__uyjoySharedListings;
  }

  try {
    const raw = await fs.readFile(STORE_PATH, "utf-8");
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      globalForListings.__uyjoySharedListings = parsed as Listing[];
      return globalForListings.__uyjoySharedListings;
    }
  } catch {
    // Fayl hali yaratilmagan
  }

  globalForListings.__uyjoySharedListings = [];
  return [];
}

export async function writeSharedListings(items: Listing[]): Promise<void> {
  globalForListings.__uyjoySharedListings = items;
  try {
    await fs.writeFile(STORE_PATH, JSON.stringify(items), "utf-8");
  } catch {
    // Agar disk yozish cheklangan bo'lsa ham global xotirada saqlanadi
  }
}

