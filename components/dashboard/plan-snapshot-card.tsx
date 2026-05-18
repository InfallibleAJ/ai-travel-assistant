import Link from "next/link";
import {
  formatDisplayDate,
  formatInr,
  latestPlan,
} from "@/lib/mock-dashboard";
import { riskBadgeClass, riskLabel } from "@/lib/risk-styles";

const cardClass =
  "flex h-full flex-col rounded-2xl border border-app-border bg-app-surface/95 p-5 shadow-[0_4px_24px_rgba(15,23,42,0.06)] backdrop-blur-sm sm:rounded-3xl sm:p-6";

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-app-border/80 py-3 last:border-0">
      <span className="text-xs font-medium uppercase tracking-wide text-app-muted">
        {label}
      </span>
      <span className="text-right text-sm font-medium text-app-fg">{value}</span>
    </div>
  );
}

export function PlanSnapshotCard() {
  return (
    <section className={cardClass}>
      <h2 className="text-base font-semibold text-app-heading sm:text-lg">
        Latest plan snapshot
      </h2>

      <div className="mt-4 rounded-2xl border border-indigo-100/80 bg-app-surface-soft/80 px-4">
        <DetailRow label="Route" value={latestPlan.routeLabel} />
        <DetailRow
          label="Dates"
          value={`${formatDisplayDate(latestPlan.departDate)} → ${formatDisplayDate(latestPlan.returnDate)}`}
        />
        <DetailRow
          label="Flight"
          value={`${latestPlan.flightLabel} — ${formatInr(latestPlan.flightAmountInr)}`}
        />
        <DetailRow
          label="Hotel"
          value={`${latestPlan.hotelLabel} — ${formatInr(latestPlan.hotelAmountInr)}`}
        />
        <div className="flex flex-wrap items-center justify-between gap-2 py-3">
          <span className="text-xs font-medium uppercase tracking-wide text-app-muted">
            Risk level
          </span>
          <span className="inline-flex items-center gap-1.5">
            <svg
              className="h-4 w-4 text-indigo-500"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              aria-hidden
            >
              <path
                strokeWidth={1.75}
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016M12 9.75h.008v.008H12V9.75z"
              />
            </svg>
            <span
              className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${riskBadgeClass(latestPlan.riskLevel)}`}
            >
              {riskLabel(latestPlan.riskLevel)}
            </span>
          </span>
        </div>
      </div>

      <Link
        href="/travel/new"
        className="mt-6 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full border-2 border-indigo-200/90 bg-white px-6 text-sm font-semibold text-indigo-700 transition hover:border-indigo-300 hover:bg-app-wash"
      >
        Open the full planner
        <svg
          className="h-4 w-4"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          aria-hidden
        >
          <path
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M6 12h12m0 0l-4-4m4 4l-4 4"
          />
        </svg>
      </Link>
    </section>
  );
}
