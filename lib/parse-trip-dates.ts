/** Natural-language & numeric date extraction for trip requests (POC). */

export type DateToken = {
  iso: string;
  index: number;
  end: number;
  source: "depart" | "return" | "neutral";
};

const REFERENCE_YEAR = 2026;

const MONTH_NAMES =
  "jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|jun(?:e)?|jul(?:y)?|aug(?:ust)?|sep(?:t(?:ember)?)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?";

const monthMap: Record<string, number> = {
  jan: 0,
  january: 0,
  feb: 1,
  february: 1,
  mar: 2,
  march: 2,
  apr: 3,
  april: 3,
  may: 4,
  jun: 5,
  june: 5,
  jul: 6,
  july: 6,
  aug: 7,
  august: 7,
  sep: 8,
  sept: 8,
  september: 8,
  oct: 9,
  october: 9,
  nov: 10,
  november: 10,
  dec: 11,
  december: 11,
};

function normalizeMonth(token: string): number | undefined {
  const key = token.toLowerCase().replace(/\./g, "");
  return monthMap[key] ?? monthMap[key.slice(0, 3)];
}

export function toIsoDate(year: number, monthIndex: number, day: number): string | null {
  if (monthIndex < 0 || monthIndex > 11 || day < 1 || day > 31) return null;
  const d = new Date(Date.UTC(year, monthIndex, day));
  if (
    d.getUTCFullYear() !== year ||
    d.getUTCMonth() !== monthIndex ||
    d.getUTCDate() !== day
  ) {
    return null;
  }
  const m = String(monthIndex + 1).padStart(2, "0");
  const dd = String(day).padStart(2, "0");
  return `${year}-${m}-${dd}`;
}

function normalizeYear(y: number): number {
  if (y < 100) return y >= 50 ? 1900 + y : 2000 + y;
  return y;
}

function classifyDateContext(textLower: string, index: number): DateToken["source"] {
  const before = textLower.slice(Math.max(0, index - 32), index);
  if (
    /\b(return(?:ing)?|return\s+on|back\s+on|until|till|through|to)\s*$/i.test(
      before,
    ) &&
    !/\bfrom\s+to\s*$/i.test(before)
  ) {
    return "return";
  }
  if (/\b(depart(?:ing)?|departure|leave\s+on|from|on)\s*$/i.test(before)) {
    return "depart";
  }
  return "neutral";
}

function pushToken(
  tokens: DateToken[],
  iso: string | null,
  index: number,
  length: number,
  textLower: string,
) {
  if (!iso) return;
  if (tokens.some((t) => t.index === index && t.iso === iso)) return;
  tokens.push({
    iso,
    index,
    end: index + length,
    source: classifyDateContext(textLower, index),
  });
}

/** DD/MM/YYYY vs MM/DD/YYYY — prefer DD/MM (India) when ambiguous. */
function parseNumericParts(a: number, b: number, c: number): string | null {
  const year = normalizeYear(c);

  // YYYY-MM-DD (year in first segment)
  if (a >= 1000) {
    return toIsoDate(a, b - 1, c);
  }
  if (a >= 100 && a <= 999) {
    return toIsoDate(normalizeYear(a), b - 1, c);
  }

  // Day-first: 20-06-2026, 31/07/2026
  if (a > 12 && b >= 1 && b <= 12) {
    return toIsoDate(year, b - 1, a);
  }

  // Month-first (US): 06-20-2026, 06/20/2026
  if (b > 12 && a >= 1 && a <= 12) {
    return toIsoDate(year, a - 1, b);
  }

  if (a > 31 || b > 31) return null;

  // Ambiguous (e.g. 03/04/2026) — default DD/MM for this product
  const dmy = toIsoDate(year, b - 1, a);
  if (dmy) return dmy;

  if (a <= 12) return toIsoDate(year, a - 1, b);
  return null;
}

const NUM_SEP = "[/.\\-]";

/**
 * While the user is still typing a year (e.g. "12-12-20" before "2026"),
 * do not treat the numeric triplet as a complete date.
 */
function isIncompleteYearWhileTyping(
  yearStr: string,
  matchEnd: number,
  text: string,
): boolean {
  const len = yearStr.length;
  if (len >= 4) return false;
  if (len === 3) return true;

  const trimmed = text.trimEnd();
  const atInputEnd = matchEnd >= trimmed.length;
  const moreDigitsFollow = /^\d/.test(text.slice(matchEnd));

  if (len === 2) {
    return atInputEnd || moreDigitsFollow;
  }
  // Single digit year fragment (e.g. "12-12-2")
  return true;
}

function collectNumericDates(text: string, textLower: string, tokens: DateToken[]) {
  // YYYY-MM-DD, YYYY/MM/DD, YYYY.MM.DD
  const ymdRe = new RegExp(
    `\\b(\\d{4})${NUM_SEP}(\\d{1,2})${NUM_SEP}(\\d{1,2})\\b`,
    "g",
  );
  let m: RegExpExecArray | null;
  while ((m = ymdRe.exec(text)) !== null) {
    const iso = toIsoDate(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
    pushToken(tokens, iso, m.index, m[0].length, textLower);
  }

  // DD-MM-YYYY, DD/MM/YYYY, DD.MM.YYYY (+ 2-digit year)
  const dmyRe = new RegExp(
    `\\b(\\d{1,2})${NUM_SEP}(\\d{1,2})${NUM_SEP}(\\d{2,4})\\b`,
    "g",
  );
  while ((m = dmyRe.exec(text)) !== null) {
    const matchEnd = m.index + m[0].length;
    if (isIncompleteYearWhileTyping(m[3], matchEnd, text)) continue;
    const iso = parseNumericParts(Number(m[1]), Number(m[2]), Number(m[3]));
    pushToken(tokens, iso, m.index, m[0].length, textLower);
  }
}

function collectNamedDates(text: string, textLower: string, tokens: DateToken[]) {
  // DD Month YYYY · DD Mon YYYY · 20 June 2026
  const dayMonthRe = new RegExp(
    `\\b(\\d{1,2})(?:st|nd|rd|th)?\\s+(${MONTH_NAMES})(?:\\s+|,?\\s*)(\\d{4})?\\b`,
    "gi",
  );
  let m: RegExpExecArray | null;
  while ((m = dayMonthRe.exec(text)) !== null) {
    const mo = normalizeMonth(m[2]);
    if (mo === undefined) continue;
    const y = m[3] ? Number(m[3]) : REFERENCE_YEAR;
    const iso = toIsoDate(y, mo, Number(m[1]));
    pushToken(tokens, iso, m.index, m[0].length, textLower);
  }

  // Month DD, YYYY · Mon DD, YYYY · June 20, 2026 · Jun 20 2026
  const monthDayRe = new RegExp(
    `\\b(${MONTH_NAMES})\\s+(\\d{1,2})(?:st|nd|rd|th)?(?:,?\\s*)(\\d{4})?\\b`,
    "gi",
  );
  while ((m = monthDayRe.exec(text)) !== null) {
    const mo = normalizeMonth(m[1]);
    if (mo === undefined) continue;
    const y = m[3] ? Number(m[3]) : REFERENCE_YEAR;
    const iso = toIsoDate(y, mo, Number(m[2]));
    pushToken(tokens, iso, m.index, m[0].length, textLower);
  }

  // DD-Mon-YYYY · 20-Jun-2026
  const dayMonDashRe = new RegExp(
    `\\b(\\d{1,2})${NUM_SEP}(${MONTH_NAMES})${NUM_SEP}(\\d{2,4})\\b`,
    "gi",
  );
  while ((m = dayMonDashRe.exec(text)) !== null) {
    const mo = normalizeMonth(m[2]);
    if (mo === undefined) continue;
    const iso = toIsoDate(normalizeYear(Number(m[3])), mo, Number(m[1]));
    pushToken(tokens, iso, m.index, m[0].length, textLower);
  }
}

/** Named range: 12 June to 15 July */
export function parseNamedDateRange(text: string): {
  depart: string | null;
  returnDate: string | null;
} {
  const rangeRe = new RegExp(
    `\\b(\\d{1,2})(?:st|nd|rd|th)?\\s+(${MONTH_NAMES})(?:\\s+(\\d{4}))?\\s+to\\s+(\\d{1,2})(?:st|nd|rd|th)?\\s+(${MONTH_NAMES})(?:\\s+(\\d{4}))?\\b`,
    "i",
  );
  const m = rangeRe.exec(text);
  if (!m) return { depart: null, returnDate: null };
  const mo1 = normalizeMonth(m[2]);
  const mo2 = normalizeMonth(m[5]);
  if (mo1 === undefined || mo2 === undefined) return { depart: null, returnDate: null };
  const y1 = m[3] ? Number(m[3]) : REFERENCE_YEAR;
  const y2 = m[6] ? Number(m[6]) : y1;
  return {
    depart: toIsoDate(y1, mo1, Number(m[1])),
    returnDate: toIsoDate(y2, mo2, Number(m[4])),
  };
}

export function collectDateTokens(text: string): DateToken[] {
  const tokens: DateToken[] = [];
  const textLower = text.toLowerCase();

  collectNamedDates(text, textLower, tokens);
  collectNumericDates(text, textLower, tokens);

  // Dedupe overlapping spans (prefer longer / earlier match)
  tokens.sort((a, b) => a.index - b.index || b.end - a.end);
  const filtered: DateToken[] = [];
  for (const t of tokens) {
    if (filtered.some((f) => t.index < f.end && t.end > f.index)) continue;
    filtered.push(t);
  }
  return filtered;
}

export function addDays(iso: string, days: number): string {
  const d = new Date(`${iso}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

export function resolveDepartReturn(
  text: string,
  tokens: DateToken[],
): {
  depart: string | null;
  returnDate: string | null;
  returnInferred: boolean;
} {
  const range = parseNamedDateRange(text);
  if (range.depart && range.returnDate) {
    return { ...range, returnInferred: false };
  }

  const sorted = [...tokens].sort((a, b) => a.index - b.index);
  const unique: DateToken[] = [];
  for (const t of sorted) {
    if (!unique.some((u) => u.iso === t.iso)) unique.push(t);
  }

  let depart = unique.find((t) => t.source === "depart")?.iso ?? null;
  let returnDate = unique.find((t) => t.source === "return")?.iso ?? null;
  const neutral = unique.filter((t) => t.source === "neutral");

  if (!depart && neutral.length > 0) depart = neutral[0].iso;
  if (!returnDate && neutral.length > 1) {
    returnDate = neutral.find((t) => t.iso !== depart)?.iso ?? null;
  }

  let returnInferred = false;
  if (depart && !returnDate) {
    returnDate = addDays(depart, 3);
    returnInferred = true;
  }

  if (depart && returnDate && returnDate < depart) {
    const bumpedYear = Number(returnDate.slice(0, 4)) + 1;
    const bumped = `${bumpedYear}${returnDate.slice(4)}`;
    if (bumped > depart) returnDate = bumped;
    else [depart, returnDate] = [returnDate, depart];
  }

  return { depart, returnDate, returnInferred };
}
