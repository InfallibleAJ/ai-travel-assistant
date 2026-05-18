import { demoLogin } from "@/lib/mock-auth";

export const SESSION_KEY = "brd-travel-session";

export type TravelSession = {
  email: string;
  name: string;
  company: string;
  city: string;
  signedInAt: string;
};

export function parseSession(raw: string | null): TravelSession | null {
  if (!raw) return null;
  try {
    const data = JSON.parse(raw) as Partial<TravelSession>;
    if (
      typeof data.email === "string" &&
      typeof data.name === "string" &&
      typeof data.company === "string" &&
      typeof data.city === "string"
    ) {
      return {
        email: data.email,
        name: data.name,
        company: data.company,
        city: data.city,
        signedInAt:
          typeof data.signedInAt === "string"
            ? data.signedInAt
            : new Date().toISOString(),
      };
    }
  } catch {
    /* invalid JSON */
  }
  return null;
}

export function readSession(): TravelSession | null {
  if (typeof window === "undefined") return null;
  return parseSession(sessionStorage.getItem(SESSION_KEY));
}

export function clearSession(): void {
  if (typeof window === "undefined") return;
  sessionStorage.removeItem(SESSION_KEY);
}

export function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

/** Fallback profile when browsing without signing in (POC). */
export const guestProfile = {
  name: demoLogin.displayName,
  email: demoLogin.email,
  company: demoLogin.company,
  city: demoLogin.city,
} as const;
