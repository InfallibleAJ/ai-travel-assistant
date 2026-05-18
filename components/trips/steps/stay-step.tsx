import { formatInr } from "@/lib/mock-dashboard";
import { PolicyBadge } from "@/components/trips/policy-badge";
import {
  formatPlannerDates,
  mockHotels,
  type PlannerHotel,
} from "@/lib/mock-trip-planner";

type ParsedTrip = ReturnType<
  typeof import("@/lib/mock-trip-planner").parseTripRequest
>;

type StayStepProps = {
  parsed: ParsedTrip;
  selectedHotelId: string;
  onSelectHotel: (id: string) => void;
  onBack: () => void;
  onContinue: () => void;
};

export function StayStep({
  parsed,
  selectedHotelId,
  onSelectHotel,
  onBack,
  onContinue,
}: StayStepProps) {
  return (
    <div>
      <div>
        <h3 className="text-base font-semibold text-app-heading sm:text-lg">
          Hotel options
        </h3>
        <p className="mt-0.5 text-sm text-app-muted">
          {parsed.destinationShort} ·{" "}
          {formatPlannerDates(parsed.departDate, parsed.returnDate)}
        </p>
      </div>

      <ul className="mt-5 grid gap-4 sm:grid-cols-2">
        {mockHotels.map((hotel) => (
          <HotelCard
            key={hotel.id}
            hotel={hotel}
            selected={hotel.id === selectedHotelId}
            onSelect={() => onSelectHotel(hotel.id)}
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
          Review approval
        </button>
      </div>
    </div>
  );
}

function HotelCard({
  hotel,
  selected,
  onSelect,
}: {
  hotel: PlannerHotel;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <li>
      <button
        type="button"
        onClick={onSelect}
        className={`flex h-full w-full flex-col rounded-2xl border p-4 text-left transition ${
          selected
            ? "border-indigo-300 bg-indigo-50/20 ring-2 ring-indigo-200/80"
            : "border-app-border bg-white hover:border-indigo-200"
        }`}
      >
        <div className="flex items-start justify-between gap-2">
          <span className="rounded-full bg-indigo-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-indigo-700">
            {hotel.tag}
          </span>
          <PolicyBadge status={hotel.policyStatus} />
        </div>
        <div className="mt-3 flex h-24 items-center justify-center rounded-xl bg-gradient-to-br from-slate-100 to-indigo-50 text-app-muted">
          <svg className="h-8 w-8 opacity-40" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
            <path strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" d="M3.75 21h16.5M4.5 3h15m-1.5 18V6.75A2.25 2.25 0 0015.75 4.5h-7.5A2.25 2.25 0 006 6.75V21" />
          </svg>
        </div>
        <p className="mt-3 font-semibold text-app-heading">{hotel.name}</p>
        <p className="mt-0.5 text-xs text-app-muted">{hotel.distance}</p>
        <p className="mt-1 text-xs text-app-muted">
          {"★".repeat(hotel.stars)} · {hotel.amenities}
        </p>
        <p className="mt-3 text-sm font-bold text-app-eyebrow">
          {formatInr(hotel.pricePerNightInr)}
          <span className="text-xs font-normal text-app-muted"> / night</span>
        </p>
      </button>
    </li>
  );
}
