import {
  budgetSummary,
  computeTripEstimate,
  formatPlannerDates,
  getTripNights,
  tripReadinessBase,
  type PlannerFlight,
  type PlannerHotel,
} from "@/lib/mock-trip-planner";

type ParsedTrip = ReturnType<
  typeof import("@/lib/mock-trip-planner").parseTripRequest
>;

type TripReadinessSidebarProps = {
  parsed: ParsedTrip;
  userEmail: string;
  activeStep: string;
  flight: PlannerFlight;
  hotel: PlannerHotel;
};

function ReadinessCard({
  label,
  title,
  detail,
  extra,
}: {
  label: string;
  title: string;
  detail: string;
  extra?: string;
}) {
  return (
    <div className="rounded-2xl border border-app-border bg-app-surface-soft/80 p-3.5">
      <p className="text-[10px] font-semibold uppercase tracking-wide text-app-muted">
        {label}
      </p>
      <p className="mt-1.5 text-sm font-semibold text-app-heading">{title}</p>
      <p className="mt-0.5 text-xs text-app-muted">{detail}</p>
      {extra ? <p className="mt-1 text-xs text-app-muted">{extra}</p> : null}
    </div>
  );
}

export function TripReadinessSidebar({
  parsed,
  userEmail,
  activeStep,
  flight,
  hotel,
}: TripReadinessSidebarProps) {
  const nights = getTripNights(parsed.departDate, parsed.returnDate);
  const { total } = computeTripEstimate(
    flight.priceInr,
    hotel.pricePerNightInr,
    nights,
  );
  const budget = budgetSummary(total, tripReadinessBase.allocatedInr);

  const statusBadge =
    activeStep === "approval" && budget.overBudget
      ? { label: "Manager review", className: "bg-app-warn-bg text-app-warn-fg" }
      : activeStep === "request"
        ? { label: "Pre-check", className: "bg-app-highlight text-app-highlight-fg" }
        : { label: "In progress", className: "bg-indigo-100 text-indigo-800" };

  return (
    <aside className="h-fit rounded-2xl border border-app-border bg-app-surface/95 p-5 shadow-[0_4px_24px_rgba(15,23,42,0.06)] backdrop-blur-sm sm:rounded-3xl sm:p-6 xl:sticky xl:top-20">
      <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-app-eyebrow">
        Trip readiness
      </p>
      <p className="mt-2 text-lg font-bold tracking-tight text-app-heading">
        {parsed.originShort} to {parsed.destinationShort}
      </p>
      <p className="mt-0.5 truncate text-xs text-app-muted">{userEmail}</p>
      <span
        className={`mt-3 inline-flex rounded-full px-2.5 py-1 text-[11px] font-semibold ${statusBadge.className}`}
      >
        {statusBadge.label}
      </span>

      <div className="mt-5 space-y-3">
        <ReadinessCard
          label="Route"
          title={`${parsed.originShort} → ${parsed.destinationShort}`}
          detail={
            activeStep === "request"
              ? "Ready to price"
              : formatPlannerDates(parsed.departDate, parsed.returnDate)
          }
        />
        <ReadinessCard
          label="Visa"
          title={tripReadinessBase.visaLabel}
          detail={tripReadinessBase.visaDetail}
        />
        <div className="rounded-2xl border border-app-border bg-app-surface-soft/80 p-3.5">
          <p className="text-[10px] font-semibold uppercase tracking-wide text-app-muted">
            Budget
          </p>
          <p className="mt-1.5 text-sm font-semibold text-app-heading">
            {budget.estimatedLabel} estimated
          </p>
          <p className="text-xs text-app-muted">
            vs {budget.allocatedLabel} allocated
          </p>
          <div className="mt-3 h-2 overflow-hidden rounded-full bg-app-border">
            <div
              className={`h-full rounded-full ${
                budget.overBudget
                  ? "bg-gradient-to-r from-amber-400 to-red-500"
                  : "bg-gradient-to-r from-indigo-400 to-violet-500"
              }`}
              style={{ width: `${budget.usedPct}%` }}
            />
          </div>
          <p
            className={`mt-2 text-xs font-medium ${
              budget.overBudget ? "text-app-warn-fg" : "text-app-success-fg"
            }`}
          >
            {budget.overBudget
              ? "Manager approval needed above budget"
              : `${budget.remainingLabel} remaining buffer`}
          </p>
        </div>
        <ReadinessCard
          label="Company context"
          title={`Policy: ${tripReadinessBase.policyLabel}`}
          detail={tripReadinessBase.policyDetail}
          extra={`Cost center · ${tripReadinessBase.costCenter}`}
        />
        {activeStep !== "request" ? (
          <ReadinessCard
            label="Selections"
            title={`${flight.airline} · ${hotel.name}`}
            detail={`Approver · ${tripReadinessBase.approver}`}
          />
        ) : null}
        <ReadinessCard
          label="Saved preferences"
          title="Traveler defaults"
          detail={tripReadinessBase.savedPreferences}
        />
      </div>
    </aside>
  );
}
