export type RiskLevel = "low" | "medium" | "high";

export type DashboardTrip = {
  id: string;
  routeLabel: string;
  origin: string;
  destination: string;
  departDate: string;
  returnDate: string;
  riskLevel: RiskLevel;
};

export type DashboardPlanSnapshot = {
  routeLabel: string;
  departDate: string;
  returnDate: string;
  flightLabel: string;
  flightAmountInr: number;
  hotelLabel: string;
  hotelAmountInr: number;
  riskLevel: RiskLevel;
};

export const dashboardSummary = {
  savedTrips: 2,
  upcomingDate: "2026-06-12",
  upcomingCity: "Mumbai",
  upcomingNote: "Domestic · client visit",
  totalSpendInr: 154_200,
  flightSpendInr: 42_000,
  hotelSpendInr: 112_200,
  highRiskTrips: 0,
  riskStatus: "All clear",
} as const;

export const recentTrips: DashboardTrip[] = [
  {
    id: "blr-mum-jun",
    routeLabel: "Bengaluru to Mumbai",
    origin: "Bengaluru (BLR)",
    destination: "Mumbai (BOM)",
    departDate: "2026-06-12",
    returnDate: "2026-06-15",
    riskLevel: "medium",
  },
  {
    id: "del-hyd-may",
    routeLabel: "Delhi to Hyderabad",
    origin: "Delhi (DEL)",
    destination: "Hyderabad (HYD)",
    departDate: "2026-05-22",
    returnDate: "2026-05-24",
    riskLevel: "low",
  },
];

export const latestPlan: DashboardPlanSnapshot = {
  routeLabel: "Bengaluru → Mumbai",
  departDate: "2026-06-12",
  returnDate: "2026-06-15",
  flightLabel: "IndiGo 6E-453 · BLR–BOM",
  flightAmountInr: 28_400,
  hotelLabel: "Business stay near BKC — Trident Nariman Point",
  hotelAmountInr: 85_600,
  riskLevel: "medium",
};

export function formatInr(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDisplayDate(iso: string): string {
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(`${iso}T12:00:00`));
}
