export type CabinClass = "economy" | "business" | "first";

export type TravelRequestInput = {
  origin: string;
  destination: string;
  departDate: string;
  returnDate: string;
  budgetUsd: number;
  cabin: CabinClass;
  preferredAirlines: string;
  tripPurpose: string;
};

export type FlightOption = {
  id: string;
  rank: number;
  airline: string;
  routeLabel: string;
  stops: number;
  durationHours: number;
  priceUsd: number;
  matchScore: number;
  policyStatus: "compliant" | "exception";
  notes: string;
};
