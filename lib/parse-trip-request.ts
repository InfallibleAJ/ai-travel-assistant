import { collectDateTokens, resolveDepartReturn } from "@/lib/parse-trip-dates";
import type { TripCategory } from "@/lib/mock-trip-planner";

export type ParsedCabin = "economy" | "business" | "first";

export type ParsedTripRequest = {
  origin: string;
  destination: string;
  originShort: string;
  destinationShort: string;
  departDate: string;
  returnDate: string;
  travelers: number;
  cabin: ParsedCabin;
  routeLabel: string;
  warnings: string[];
  purposeHint: string | null;
  suggestedCategory: TripCategory | null;
  /** Which fields were extracted from the user's text (not defaults). */
  fieldsFromText: {
    origin: boolean;
    destination: boolean;
    departDate: boolean;
    returnDate: boolean;
    travelers: boolean;
    cabin: boolean;
  };
};

type CityEntry = {
  pattern: RegExp;
  value: string;
  short: string;
};

const cities: CityEntry[] = [
  { pattern: /\bbengaluru\b|\bbangalore\b/i, value: "Bengaluru (BLR)", short: "Bengaluru" },
  { pattern: /\bmumbai\b|\bbombay\b/i, value: "Mumbai (BOM)", short: "Mumbai" },
  { pattern: /\bnew\s+delhi\b/i, value: "Delhi (DEL)", short: "Delhi" },
  { pattern: /\bdelhi\b/i, value: "Delhi (DEL)", short: "Delhi" },
  { pattern: /\bhyderabad\b/i, value: "Hyderabad (HYD)", short: "Hyderabad" },
  { pattern: /\bchennai\b|\bmadras\b/i, value: "Chennai (MAA)", short: "Chennai" },
  { pattern: /\bkolkata\b|\bcalcutta\b/i, value: "Kolkata (CCU)", short: "Kolkata" },
  { pattern: /\bpune\b/i, value: "Pune (PNQ)", short: "Pune" },
  { pattern: /\bahmedabad\b/i, value: "Ahmedabad (AMD)", short: "Ahmedabad" },
  { pattern: /\bvadodara\b|\bbaroda\b/i, value: "Vadodara (BDQ)", short: "Vadodara" },
  { pattern: /\bsurat\b/i, value: "Surat (STV)", short: "Surat" },
  { pattern: /\bjaipur\b/i, value: "Jaipur (JAI)", short: "Jaipur" },
  { pattern: /\blucknow\b/i, value: "Lucknow (LKO)", short: "Lucknow" },
  { pattern: /\bchandigarh\b/i, value: "Chandigarh (IXC)", short: "Chandigarh" },
  { pattern: /\bindore\b/i, value: "Indore (IDR)", short: "Indore" },
  { pattern: /\bbhopal\b/i, value: "Bhopal (BHO)", short: "Bhopal" },
  { pattern: /\bnagpur\b/i, value: "Nagpur (NAG)", short: "Nagpur" },
  { pattern: /\bcoimbatore\b/i, value: "Coimbatore (CJB)", short: "Coimbatore" },
  { pattern: /\bgoa\b/i, value: "Goa (GOI)", short: "Goa" },
  { pattern: /\bkochi\b|\bcochin\b/i, value: "Kochi (COK)", short: "Kochi" },
];

/** Words that must not be treated as city names when using free-text fallback. */
const routeStopWords = new Set([
  "a",
  "an",
  "the",
  "my",
  "trip",
  "client",
  "meeting",
  "conference",
  "training",
  "audit",
  "visit",
  "office",
]);

const categoryKeywords: { pattern: RegExp; category: TripCategory }[] = [
  { pattern: /\bclient\s+meet/i, category: "Client Meeting" },
  { pattern: /\bconference\b/i, category: "Conference" },
  { pattern: /\btraining\b/i, category: "Training" },
  { pattern: /\bsite\s+audit\b/i, category: "Site Audit" },
];

const defaults = {
  origin: "Bengaluru (BLR)",
  destination: "Mumbai (BOM)",
  originShort: "Bengaluru",
  destinationShort: "Mumbai",
  departDate: "2026-06-12",
  returnDate: "2026-06-15",
  travelers: 1,
  cabin: "economy" as ParsedCabin,
};

function resolveCity(name: string): CityEntry | null {
  const trimmed = name.trim();
  if (!trimmed) return null;
  for (const c of cities) {
    if (c.pattern.test(trimmed)) return c;
  }
  return null;
}

function titleCasePhrase(raw: string): string {
  return raw
    .trim()
    .replace(/\s+/g, " ")
    .split(" ")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
    .join(" ");
}

/** Known city lookup, or accept any reasonable place name from “from X to Y”. */
function cityFromPhrase(raw: string): CityEntry | null {
  const cleaned = raw
    .trim()
    .replace(/[^a-zA-Z\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  if (cleaned.length < 2) return null;

  const known = resolveCity(cleaned);
  if (known) return known;

  const words = cleaned.toLowerCase().split(" ");
  if (words.some((w) => routeStopWords.has(w))) return null;
  if (words.length > 4) return null;

  const short = titleCasePhrase(cleaned);
  return {
    pattern: /\b__/,
    value: short,
    short,
  };
}

function parseRoute(text: string): {
  origin: CityEntry | null;
  destination: CityEntry | null;
} {
  const fromTo =
    /\bfrom\s+([a-z][a-z\s]{1,30}?)\s+to\s+([a-z][a-z\s]{1,30}?)(?=\s+for|\s+on|\s+in|\s*,|\s*\.|\s+return|\s+depart|$)/i.exec(
      text,
    );
  if (fromTo) {
    const o = cityFromPhrase(fromTo[1]);
    const d = cityFromPhrase(fromTo[2]);
    if (o && d && o.short !== d.short) return { origin: o, destination: d };
  }

  const arrow =
    /\b([a-z][a-z\s]{1,25}?)\s*(?:→|->|to)\s*([a-z][a-z\s]{1,25}?)(?=\s+for|\s+on|\s*,|\s*\.|\s+\d|\s+return|$)/i.exec(
      text,
    );
  if (arrow) {
    const o = cityFromPhrase(arrow[1]);
    const d = cityFromPhrase(arrow[2]);
    if (o && d && o.short !== d.short) return { origin: o, destination: d };
  }

  const found: { entry: CityEntry; index: number }[] = [];
  const lower = text.toLowerCase();
  for (const entry of cities) {
    const m = lower.match(entry.pattern);
    if (m?.index !== undefined && !found.some((f) => f.entry.short === entry.short)) {
      found.push({ entry, index: m.index });
    }
  }
  found.sort((a, b) => a.index - b.index);

  if (found.length >= 2) {
    return { origin: found[0].entry, destination: found[1].entry };
  }
  if (found.length === 1) {
    return { origin: found[0].entry, destination: null };
  }
  return { origin: null, destination: null };
}

function parseDates(text: string): {
  depart: string | null;
  returnDate: string | null;
  returnInferred: boolean;
} {
  const tokens = collectDateTokens(text);
  return resolveDepartReturn(text, tokens);
}

function parseTravelers(text: string): number | null {
  const patterns = [
    /\b(\d+)\s*(?:travell?ers?|people|passengers?|pax|guests?|adults?)\b/i,
    /\bfor\s+(\d+)\s*(?:people|persons?)?\b/i,
    /\bparty\s+of\s+(\d+)\b/i,
  ];
  for (const re of patterns) {
    const m = re.exec(text);
    if (m) {
      const n = Number(m[1]);
      if (n >= 1 && n <= 9) return n;
    }
  }
  return null;
}

function parseCabin(text: string): ParsedCabin | null {
  if (/\bfirst(?:\s+class)?\b/i.test(text)) return "first";
  if (/\bbusiness(?:\s+class)?\b/i.test(text)) return "business";
  if (/\beconomy(?:\s+class)?\b/i.test(text)) return "economy";
  return null;
}

function parsePurpose(text: string): { hint: string | null; category: TripCategory | null } {
  for (const { pattern, category } of categoryKeywords) {
    const m = pattern.exec(text);
    if (m) return { hint: m[0], category };
  }
  const forMatch =
    /\bfor\s+(?:a\s+)?([a-z][a-z\s]{2,40}?)(?=\s+on|\s+from|\s+to|,|\.|$)/i.exec(text);
  if (forMatch) return { hint: forMatch[1].trim(), category: null };
  return { hint: null, category: null };
}

export function parseTripRequest(text: string): ParsedTripRequest {
  const trimmed = text.trim();
  const warnings: string[] = [];

  if (!trimmed) {
    return {
      ...defaults,
      routeLabel: `${defaults.originShort} → ${defaults.destinationShort}`,
      warnings: ["Enter a trip description so we can parse your route and dates."],
      purposeHint: null,
      suggestedCategory: null,
      fieldsFromText: {
        origin: false,
        destination: false,
        departDate: false,
        returnDate: false,
        travelers: false,
        cabin: false,
      },
    };
  }

  const route = parseRoute(trimmed);
  const dates = parseDates(trimmed);
  const travelersN = parseTravelers(trimmed);
  const cabinVal = parseCabin(trimmed);
  const { hint: purposeHint, category: suggestedCategory } = parsePurpose(trimmed);

  const fieldsFromText = {
    origin: Boolean(route.origin),
    destination: Boolean(route.destination),
    departDate: Boolean(dates.depart),
    returnDate: Boolean(dates.returnDate) && !dates.returnInferred,
    travelers: travelersN !== null,
    cabin: cabinVal !== null,
  };

  if (!route.origin) {
    warnings.push("Could not detect origin — try “from Bengaluru” or “Bengaluru to Mumbai”.");
  }
  if (!route.destination) {
    warnings.push("Could not detect destination — try “to Mumbai” or “from Delhi to Chennai”.");
  }
  if (
    route.origin &&
    route.destination &&
    route.origin.short === route.destination.short
  ) {
    warnings.push("Origin and destination look the same — please clarify both cities.");
  }
  if (!dates.depart) {
    warnings.push("Could not detect departure date — try “on 12 June” or “2026-06-12”.");
  }
  if (dates.returnInferred) {
    warnings.push("Return date not found — using 3 nights after departure.");
  }

  const origin = route.origin?.value ?? defaults.origin;
  const destination = route.destination?.value ?? defaults.destination;
  const originShort = route.origin?.short ?? defaults.originShort;
  const destinationShort = route.destination?.short ?? defaults.destinationShort;

  return {
    origin,
    destination,
    originShort,
    destinationShort,
    departDate: dates.depart ?? defaults.departDate,
    returnDate: dates.returnDate ?? defaults.returnDate,
    travelers: travelersN ?? defaults.travelers,
    cabin: cabinVal ?? defaults.cabin,
    routeLabel: `${originShort} → ${destinationShort}`,
    warnings,
    purposeHint,
    suggestedCategory,
    fieldsFromText,
  };
}

export function isParseComplete(parsed: ParsedTripRequest): boolean {
  return (
    parsed.fieldsFromText.origin &&
    parsed.fieldsFromText.destination &&
    parsed.fieldsFromText.departDate &&
    parsed.originShort !== parsed.destinationShort
  );
}
