import { useCallback, useEffect, useSyncExternalStore } from "react";
import { useGlobals } from "./useGlobals";

/**
 * Favorites are kept only in this browser, per member:
 * localStorage "favorites:<memberId>", or "favorites:guest" before login.
 */
export const GUEST_ID = "guest";
export const favoritesKey = (memberId?: string | null): string =>
  `favorites:${memberId || GUEST_ID}`;

/** Every useFavorites user re-renders when any of them changes the list */
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((listener) => listener());

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  // other tabs change localStorage too
  const onStorage = (e: StorageEvent) => {
    if (e.key === null || e.key.startsWith("favorites:")) listener();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
};

/** Same array back while the stored text is unchanged, as useSyncExternalStore needs */
const cache = new Map<string, { raw: string | null; ids: string[] }>();
const EMPTY: string[] = [];

export const readFavorites = (key: string): string[] => {
  let raw: string | null = null;
  try {
    raw = localStorage.getItem(key);
  } catch {
    return EMPTY;
  }
  const cached = cache.get(key);
  if (cached && cached.raw === raw) return cached.ids;

  let ids: string[] = EMPTY;
  if (raw) {
    try {
      const parsed: unknown = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        ids = Array.from(new Set(parsed.filter((id): id is string => typeof id === "string")));
      }
    } catch {
      // broken data: start again with an empty list
    }
  }
  cache.set(key, { raw, ids });
  return ids;
};

const writeFavorites = (key: string, ids: string[]) => {
  try {
    if (ids.length) localStorage.setItem(key, JSON.stringify(ids));
    else localStorage.removeItem(key);
  } catch {
    // storage full or unavailable: the change is lost on reload
  }
  emit();
};

/** Moves favorites saved as a guest into the member's list */
export const mergeGuestFavorites = (memberId: string) => {
  const guestKey = favoritesKey(null);
  const guest = readFavorites(guestKey);
  if (!guest.length) return;
  const memberKey = favoritesKey(memberId);
  const merged = Array.from(new Set([...readFavorites(memberKey), ...guest]));
  writeFavorites(memberKey, merged);
  writeFavorites(guestKey, []);
};

export default function useFavorites() {
  const { authMember } = useGlobals();
  const memberId = authMember?._id ?? null;
  const key = favoritesKey(memberId);

  const favorites = useSyncExternalStore(subscribe, () => readFavorites(key));

  // after login (or signup), keep what was saved as a guest
  useEffect(() => {
    if (memberId) mergeGuestFavorites(memberId);
  }, [memberId]);

  const isFavorite = useCallback((id: string) => favorites.includes(id), [favorites]);

  const toggleFavorite = useCallback(
    (id: string) => {
      const current = readFavorites(key);
      writeFavorites(
        key,
        current.includes(id) ? current.filter((x) => x !== id) : [...current, id]
      );
    },
    [key]
  );

  return { favorites, isFavorite, toggleFavorite };
}
