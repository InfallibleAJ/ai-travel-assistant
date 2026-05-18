import { formatInr } from "@/lib/mock-dashboard";
import { PolicyBadge } from "@/components/trips/policy-badge";
import {
  formatPlannerDateShort,
  mockFlights,
  type PlannerFlight,
} from "@/lib/mock-trip-planner";

type ParsedTrip = ReturnType<
  typeof import("@/lib/mock-trip-planner").parseTripRequest
>;

type FlightStepProps = {
  parsed: ParsedTrip;
  selectedFlightId: string;
  onSelectFlight: (id: string) => void;
  onBack: () => void;
  onContinue: () => void;
};

export function FlightStep({
  parsed,
  selectedFlightId,
  onSelectFlight,
  onBack,
  onContinue,
}: FlightStepProps) {
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-base font-semibold text-app-heading sm:text-lg">
            Available flights
          </h3>
          <p className="mt-0.5 text-sm text-app-muted">
            {parsed.originShort} → {parsed.destinationShort} ·{" "}
            {formatPlannerDateShort(parsed.departDate)}
          </p>
        </div>
      </div>

      <ul className="mt-5 space-y-3">
        {mockFlights.map((flight) => (
          <FlightCard
            key={flight.id}
            flight={flight}
            selected={flight.id === selectedFlightId}
            onSelect={() => onSelectFlight(flight.id)}
          />
        ))}
      </ul>

      <div className="mt-6 flex flex-col-reverse gap-3 border-t border-app-border pt-5 sm:flex-row sm:justify-between">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex min-h-11 items-center justify-center rounded-full border-2 border-indigo-100 bg-white px-6 text-sm font-semibold text-app-heading transition hover:border-indigo-200 hover:bg-app-wash"
        >
          Back
        </button>
        <button
          type="button"
          onClick={onContinue}
          className="inline-flex min-h-11 items-center justify-center rounded-full bg-app-accent px-8 text-sm font-semibold text-app-accent-fg shadow-[0_4px_14px_rgba(99,102,241,0.35)] transition hover:bg-app-accent-hover"
        >
          Choose hotel
        </button>
      </div>
    </div>
  );
}

function FlightCard({
  flight,
  selected,
  onSelect,
}: {
  flight: PlannerFlight;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <li>
      <button
        type="button"
        onClick={onSelect}
        className={`w-full rounded-2xl border p-4 text-left transition ${
          selected
            ? "border-indigo-300 bg-indigo-50/30 ring-2 ring-indigo-200/80"
            : "border-app-border bg-white hover:border-indigo-200"
        }`}
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-100 to-violet-100 text-xs font-bold text-indigo-700">
              {flight.airline.slice(0, 2).toUpperCase()}
            </span>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-semibold text-app-heading">{flight.airline}</span>
                <span className="text-xs text-app-muted">{flight.flightCode}</span>
                <PolicyBadge status={flight.policyStatus} />
              </div>
              <p className="mt-1 text-sm text-app-muted">
                {flight.departTime} → {flight.arriveTime} · {flight.duration} ·{" "}
                {flight.stops === 0 ? "Nonstop" : `${flight.stops} stop`}
              </p>
              <p className="mt-1.5 text-xs text-app-muted">{flight.notes}</p>
            </div>
          </div>
          <p className="text-lg font-bold text-app-eyebrow sm:text-end">
            {formatInr(flight.priceInr)}
          </p>
        </div>
      </button>
    </li>
  );
}
