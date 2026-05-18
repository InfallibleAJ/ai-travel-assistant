import Link from "next/link";
import {
  formatDisplayDate,
  recentTrips,
} from "@/lib/mock-dashboard";
import { riskBadgeClass, riskLabel } from "@/lib/risk-styles";

const cardClass =
  "flex h-full flex-col rounded-2xl border border-app-border bg-app-surface/95 p-5 shadow-[0_4px_24px_rgba(15,23,42,0.06)] backdrop-blur-sm sm:rounded-3xl sm:p-6";

export function RecentTripsCard() {
  return (
    <section className={cardClass}>
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-base font-semibold text-app-heading sm:text-lg">
          Recent trips
        </h2>
        <span className="rounded-full bg-app-surface-soft px-2.5 py-1 text-[11px] font-medium text-app-muted">
          {recentTrips.length} saved
        </span>
      </div>

      <ul className="mt-5 flex flex-1 flex-col gap-3">
        {recentTrips.map((trip) => (
          <li
            key={trip.id}
            className="rounded-2xl border border-indigo-100/80 bg-gradient-to-br from-white to-indigo-50/20 p-4 transition hover:border-indigo-200"
          >
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="font-semibold text-app-heading">{trip.routeLabel}</p>
                <p className="mt-1 text-xs text-app-muted sm:text-sm">
                  {formatDisplayDate(trip.departDate)} –{" "}
                  {formatDisplayDate(trip.returnDate)}
                </p>
              </div>
              <span
                className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-semibold ${riskBadgeClass(trip.riskLevel)}`}
              >
                {riskLabel(trip.riskLevel)}
              </span>
            </div>
          </li>
        ))}
      </ul>

      <Link
        href="/travel/new"
        className="mt-5 inline-flex text-sm font-medium text-indigo-600 transition hover:text-indigo-700"
      >
        View all trip history →
      </Link>
    </section>
  );
}
