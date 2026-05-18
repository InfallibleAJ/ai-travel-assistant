import type { FlightOption, TravelRequestInput } from "./types";

function clamp(n: number, min: number, max: number) {
  return Math.min(max, Math.max(min, n));
}

/** Simple string hash for stable mock variation per request. */
function hashSeed(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) {
    h = (h << 5) - h + s.charCodeAt(i);
    h |= 0;
  }
  return Math.abs(h);
}

const BASE_OPTIONS: Omit<FlightOption, "priceUsd" | "matchScore" | "rank">[] = [
  {
    id: "emirates-dxb",
    airline: "Emirates",
    routeLabel: "Via Dubai (DXB)",
    stops: 1,
    durationHours: 19.5,
    policyStatus: "compliant",
    notes: "Strong match to Emirates preference; evening departure.",
  },
  {
    id: "qatar-doh",
    airline: "Qatar Airways",
    routeLabel: "Via Doha (DOH)",
    stops: 1,
    durationHours: 18.2,
    policyStatus: "compliant",
    notes: "One stop; competitive business fare.",
  },
  {
    id: "ethiopian-add",
    airline: "Ethiopian Airlines",
    routeLabel: "Via Addis Ababa (ADD)",
    stops: 1,
    durationHours: 21.0,
    policyStatus: "compliant",
    notes: "Lower fare; longer total time.",
  },
  {
    id: "lufthansa-fra",
    airline: "Lufthansa",
    routeLabel: "Via Frankfurt (FRA)",
    stops: 1,
    durationHours: 20.25,
    policyStatus: "compliant",
    notes: "EU hub; good backup if Gulf carriers full.",
  },
  {
    id: "direct-mock",
    airline: "Alliance partner (demo)",
    routeLabel: "Direct (demo inventory)",
    stops: 0,
    durationHours: 14.5,
    policyStatus: "exception",
    notes: "Mock direct — would require policy review in production.",
  },
];

export function buildMockRecommendations(
  input: TravelRequestInput,
): FlightOption[] {
  const seed = hashSeed(
    `${input.origin}|${input.destination}|${input.departDate}|${input.returnDate}|${input.cabin}`,
  );
  const prefs = input.preferredAirlines.toLowerCase();

  const cabinMult =
    input.cabin === "business" ? 2.4 : input.cabin === "first" ? 3.8 : 1;

  const ranked = BASE_OPTIONS.map((opt, i) => {
    const jitter = ((seed + i * 17) % 200) - 100;
    const basePrice =
      980 * cabinMult + opt.stops * -120 + opt.durationHours * 28 + jitter;
    const priceUsd = Math.round(clamp(basePrice, 420, input.budgetUsd * 0.98));

    let matchScore = 72 + ((seed + i) % 18);
    if (prefs.includes("emirates") && opt.airline === "Emirates") {
      matchScore += 14;
    }
    if (prefs.includes("qatar") && opt.airline === "Qatar Airways") {
      matchScore += 14;
    }
    if (opt.policyStatus === "exception") {
      matchScore -= 8;
    }
    matchScore = clamp(Math.round(matchScore), 55, 98);

    return {
      ...opt,
      priceUsd,
      matchScore,
      rank: 0,
    } satisfies FlightOption;
  });

  ranked.sort((a, b) => b.matchScore - a.matchScore || a.priceUsd - b.priceUsd);
  ranked.forEach((r, idx) => {
    r.rank = idx + 1;
  });

  return ranked;
}

/** BRD POC example — used when URL/session have no complete request. */
export function getDemoTravelRequest(): TravelRequestInput {
  return {
    origin: "Hyderabad (HYD)",
    destination: "Johannesburg (JNB)",
    departDate: "2026-06-15",
    returnDate: "2026-06-20",
    budgetUsd: 2500,
    cabin: "business",
    preferredAirlines: "Emirates, Qatar Airways",
    tripPurpose: "Executive meetings (demo scenario)",
  };
}

export function parseTravelRequestFromSearch(
  params: URLSearchParams,
): TravelRequestInput | null {
  const origin = params.get("origin")?.trim() ?? "";
  const destination = params.get("destination")?.trim() ?? "";
  const departDate = params.get("departDate")?.trim() ?? "";
  const returnDate = params.get("returnDate")?.trim() ?? "";
  const budgetRaw = params.get("budgetUsd");
  const cabin = (params.get("cabin") ?? "business") as TravelRequestInput["cabin"];
  const preferredAirlines = params.get("preferredAirlines")?.trim() ?? "";
  const tripPurpose = params.get("tripPurpose")?.trim() ?? "";

  if (!origin || !destination || !departDate || !returnDate) {
    return null;
  }

  const budgetUsd = Math.max(300, Number(budgetRaw) || 2500);
  const cabinSafe: TravelRequestInput["cabin"] =
    cabin === "economy" || cabin === "business" || cabin === "first"
      ? cabin
      : "business";

  return {
    origin,
    destination,
    departDate,
    returnDate,
    budgetUsd,
    cabin: cabinSafe,
    preferredAirlines,
    tripPurpose,
  };
}
