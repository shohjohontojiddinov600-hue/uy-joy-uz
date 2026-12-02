import { Listing, ListingStatus } from "@/types/listing";

const LOCAL_LISTINGS_KEY = "uyjoy_user_listings";
export const LOCAL_LISTINGS_CHANGED_EVENT = "uyjoy-local-listings-changed";

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80";

export function getLocalListings(): Listing[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(LOCAL_LISTINGS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as Listing[]) : [];
  } catch {
    return [];
  }
}

export function saveLocalListing(listing: Listing): void {
  if (typeof window === "undefined") return;
  const current = getLocalListings();
  const next = [listing, ...current.filter((item) => item.id !== listing.id)];

  const attempts: Listing[][] = [
    next,
    [
      { ...listing, images: listing.images.slice(0, 1) },
      ...current.filter((item) => item.id !== listing.id),
    ],
    [
      { ...listing, images: [FALLBACK_IMAGE] },
      ...current.filter((item) => item.id !== listing.id),
    ],
  ];

  for (const candidate of attempts) {
    try {
      window.localStorage.setItem(LOCAL_LISTINGS_KEY, JSON.stringify(candidate));
      window.dispatchEvent(new CustomEvent(LOCAL_LISTINGS_CHANGED_EVENT));
      return;
    } catch {
      // Try lighter image payload
    }
  }
}

export function updateLocalListing(updated: Listing): void {
  if (typeof window === "undefined") return;
  const current = getLocalListings();
  const next = current.map((item) => (item.id === updated.id ? updated : item));
  try {
    window.localStorage.setItem(LOCAL_LISTINGS_KEY, JSON.stringify(next));
    window.dispatchEvent(new CustomEvent(LOCAL_LISTINGS_CHANGED_EVENT));
  } catch {
    // ignore
  }
}

export function updateLocalListingStatus(
  id: string,
  status: ListingStatus
): Listing | null {
  const current = getLocalListings();
  const target = current.find((item) => item.id === id);
  if (!target) return null;
  const updated: Listing = { ...target, status };
  updateLocalListing(updated);
  return updated;
}

export function deleteLocalListing(id: string): void {
  if (typeof window === "undefined") return;
  const current = getLocalListings();
  const next = current.filter((item) => item.id !== id);
  try {
    window.localStorage.setItem(LOCAL_LISTINGS_KEY, JSON.stringify(next));
    window.dispatchEvent(new CustomEvent(LOCAL_LISTINGS_CHANGED_EVENT));
  } catch {
    // ignore
  }
}

export function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ""));
    reader.onerror = () => reject(new Error("Rasmni o'qishda xatolik."));
    reader.readAsDataURL(file);
  });
}
