import type { TripCategory } from "@/lib/mock-trip-planner";

const categoryPhrases: Record<TripCategory, string> = {
  "Client Meeting": "client meeting",
  Conference: "conference",
  Training: "training",
  "Site Audit": "site audit",
};

/** Removes known trip-type phrases from free text. */
const purposeClauseRe =
  /\s+for\s+(?:a\s+)?(?:client\s+meeting|conference|training|site\s+audit)\b/gi;

/** Insert trip purpose before the first date-like segment, or append at end. */
const dateLeadInRe =
  /\s+(?=(?:on|from)\s+\d|\breturning\b|\b\d{1,2}[/.-]\d)/i;

export function getCategoryPhrase(category: TripCategory): string {
  return categoryPhrases[category];
}

/** Update trip request text when the user picks a trip type pill. */
export function applyCategoryToTripText(
  text: string,
  category: TripCategory,
): string {
  const trimmed = text.trim();
  if (!trimmed) {
    return `Plan a trip for a ${categoryPhrases[category]}.`;
  }

  const withoutPurpose = trimmed.replace(purposeClauseRe, "").replace(/\s+/g, " ");
  const clause = ` for a ${categoryPhrases[category]}`;

  if (dateLeadInRe.test(withoutPurpose)) {
    return withoutPurpose.replace(dateLeadInRe, `${clause} `).trim();
  }

  return `${withoutPurpose}${clause}`.trim();
}

export function categoryMatchesText(
  category: TripCategory,
  suggested: TripCategory | null,
): boolean {
  return suggested === category;
}
