import { formatInr } from "@/lib/mock-dashboard";

export type PlannerStepId = "request" | "flight" | "stay" | "approval";

export type TripCategory =
  | "Client Meeting"
  | "Conference"
  | "Training"
  | "Site Audit";

export type PolicyBadge = "compliant" | "over_budget" | "needs_approval";

export type PlannerFlight = {
  id: string;
  airline: string;
  flightCode: string;
  departTime: string;
  arriveTime: string;
  duration: string;
  stops: number;
  priceInr: number;
  policyStatus: PolicyBadge;
  notes: string;
};

export type PlannerHotel = {
  id: string;
  tag: string;
  name: string;
  distance: string;
  stars: number;
  amenities: string;
  pricePerNightInr: number;
  policyStatus: PolicyBadge;
};

export const defaultTripRequest =
  "Plan my trip from Bengaluru to Mumbai for a client meeting on 12 June, returning 15 June.";

export const defaultParsed = {
  origin: "Bengaluru (BLR)",
  destination: "Mumbai (BOM)",
  originShort: "Bengaluru",
  destinationShort: "Mumbai",
  departDate: "2026-06-12",
  returnDate: "2026-06-15",
  travelers: 1,
  cabin: "economy" as const,
  routeLabel: "Bengaluru → Mumbai",
};

export const tripCategories: TripCategory[] = [
  "Client Meeting",
  "Conference",
  "Training",
  "Site Audit",
];

export const quickActions = [
  "Check policy",
  "Find lower fare",
  "Hotels near office",
  "Draft manager note",
  "Save preference",
] as const;

export const plannerSteps: {
  id: PlannerStepId;
  label: string;
  subtitle: string;
}[] = [
  { id: "request", label: "Request", subtitle: "Traveler intent" },
  { id: "flight", label: "Flight", subtitle: "Route and fare" },
  { id: "stay", label: "Stay", subtitle: "Lodging fit" },
  { id: "approval", label: "Approval", subtitle: "Policy summary" },
];

export const stepOrder: PlannerStepId[] = [
  "request",
  "flight",
  "stay",
  "approval",
];

export const tripReadinessBase = {
  visaLabel: "Not required",
  visaDetail: "Domestic travel within India",
  allocatedInr: 120_000,
  policyLabel: "Applied",
  policyDetail: "Standard business travel · India domestic",
  costCenter: "IN-ENG-0421",
  approver: "Ravi Sharma",
  savedPreferences:
    "Morning flights, vegetarian meals, hotel near client office (BKC).",
};

export const mockFlights: PlannerFlight[] = [
  {
    id: "6e-453",
    airline: "IndiGo",
    flightCode: "6E-453",
    departTime: "07:15",
    arriveTime: "09:30",
    duration: "2h 15m",
    stops: 0,
    priceInr: 8_400,
    policyStatus: "compliant",
    notes: "Best match — morning nonstop, within economy cap.",
  },
  {
    id: "ai-508",
    airline: "Air India",
    flightCode: "AI-508",
    departTime: "11:40",
    arriveTime: "14:05",
    duration: "2h 25m",
    stops: 0,
    priceInr: 9_200,
    policyStatus: "compliant",
    notes: "Full-service carrier; flexible fare class.",
  },
  {
    id: "uk-876",
    airline: "Vistara",
    flightCode: "UK-876",
    departTime: "18:20",
    arriveTime: "20:35",
    duration: "2h 15m",
    stops: 0,
    priceInr: 12_800,
    policyStatus: "over_budget",
    notes: "Premium economy upsell — exceeds domestic cap.",
  },
  {
    id: "sg-2741",
    airline: "SpiceJet",
    flightCode: "SG-2741",
    departTime: "14:10",
    arriveTime: "17:55",
    duration: "3h 45m",
    stops: 1,
    priceInr: 6_900,
    policyStatus: "compliant",
    notes: "One stop via Hyderabad; lowest fare.",
  },
];

export const mockHotels: PlannerHotel[] = [
  {
    id: "trident-bkc",
    tag: "AI pick",
    name: "Trident Nariman Point",
    distance: "2.1 km from BKC client office",
    stars: 5,
    amenities: "Free Wi‑Fi · Breakfast · Gym",
    pricePerNightInr: 8_500,
    policyStatus: "compliant",
  },
  {
    id: "ginger-andheri",
    tag: "Best value",
    name: "Ginger Mumbai Andheri",
    distance: "4.8 km from BKC",
    stars: 3,
    amenities: "Free Wi‑Fi · Compact rooms",
    pricePerNightInr: 4_200,
    policyStatus: "compliant",
  },
  {
    id: "taj-lands",
    tag: "Premium",
    name: "Taj Lands End",
    distance: "6.2 km from BKC",
    stars: 5,
    amenities: "Sea view · Club lounge",
    pricePerNightInr: 11_200,
    policyStatus: "over_budget",
  },
  {
    id: "itc-central",
    tag: "Needs approval",
    name: "ITC Grand Central",
    distance: "3.4 km from BKC",
    stars: 5,
    amenities: "Business floor · Spa",
    pricePerNightInr: 9_800,
    policyStatus: "needs_approval",
  },
];

export const perDiemInrPerDay = 2_500;

export function formatPlannerDates(depart: string, returnDate: string): string {
  const fmt = (iso: string) =>
    new Intl.DateTimeFormat("en-IN", {
      day: "numeric",
      month: "short",
    }).format(new Date(`${iso}T12:00:00`));
  return `${fmt(depart)} – ${fmt(returnDate)}`;
}

export function formatPlannerDateShort(iso: string): string {
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
  }).format(new Date(`${iso}T12:00:00`));
}

export function budgetSummary(estimated: number, allocated: number) {
  const remaining = allocated - estimated;
  const usedPct = Math.min(100, Math.round((estimated / allocated) * 100));
  const overBudget = estimated > allocated;
  return {
    estimatedLabel: formatInr(estimated),
    allocatedLabel: formatInr(allocated),
    remainingLabel: formatInr(Math.abs(remaining)),
    usedPct,
    overBudget,
  };
}

export function getTripNights(depart: string, returnDate: string): number {
  const ms =
    new Date(`${returnDate}T12:00:00`).getTime() -
    new Date(`${depart}T12:00:00`).getTime();
  return Math.max(1, Math.round(ms / 86_400_000));
}

export function computeTripEstimate(
  flightInr: number,
  hotelPerNightInr: number,
  nights: number,
) {
  const hotelTotal = hotelPerNightInr * nights;
  const perDiem = perDiemInrPerDay * nights;
  const total = flightInr + hotelTotal + perDiem;
  return { hotelTotal, perDiem, total, nights };
}

export function policyBadgeLabel(status: PolicyBadge): string {
  switch (status) {
    case "compliant":
      return "Policy OK";
    case "over_budget":
      return "Over budget";
    case "needs_approval":
      return "Needs approval";
  }
}

export function policyBadgeClass(status: PolicyBadge): string {
  switch (status) {
    case "compliant":
      return "bg-app-success-bg text-app-success-fg";
    case "over_budget":
      return "bg-red-50 text-red-700";
    case "needs_approval":
      return "bg-app-warn-bg text-app-warn-fg";
  }
}

export { isParseComplete, parseTripRequest } from "@/lib/parse-trip-request";
export type { ParsedTripRequest } from "@/lib/parse-trip-request";

export function stepIndex(step: PlannerStepId): number {
  return stepOrder.indexOf(step);
}

export function nextStep(step: PlannerStepId): PlannerStepId | null {
  const i = stepIndex(step);
  return i < stepOrder.length - 1 ? stepOrder[i + 1] : null;
}

export function prevStep(step: PlannerStepId): PlannerStepId | null {
  const i = stepIndex(step);
  return i > 0 ? stepOrder[i - 1] : null;
}
