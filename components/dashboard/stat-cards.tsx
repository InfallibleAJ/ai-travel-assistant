import type { ReactNode } from "react";
import {
  dashboardSummary,
  formatDisplayDate,
  formatInr,
} from "@/lib/mock-dashboard";

const cardClass =
  "rounded-2xl border border-app-border bg-app-surface/95 p-4 shadow-[0_4px_24px_rgba(15,23,42,0.06)] backdrop-blur-sm sm:rounded-3xl sm:p-5";

function StatIcon({
  children,
  tone = "indigo",
}: {
  children: ReactNode;
  tone?: "indigo" | "sky" | "emerald" | "amber";
}) {
  const tones = {
    indigo: "from-indigo-100 to-violet-100 text-indigo-600",
    sky: "from-sky-100 to-cyan-100 text-sky-700",
    emerald: "from-emerald-100 to-teal-100 text-emerald-700",
    amber: "from-amber-100 to-orange-100 text-amber-700",
  };
  return (
    <span
      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${tones[tone]}`}
    >
      {children}
    </span>
  );
}

function StatCardLayout({
  label,
  children,
  meta,
  icon,
}: {
  label: string;
  children: ReactNode;
  meta?: string;
  icon: ReactNode;
}) {
  return (
    <article className={cardClass}>
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-medium text-app-muted">{label}</p>
          {children}
          {meta ? <p className="mt-1 text-xs text-app-muted">{meta}</p> : null}
        </div>
        {icon}
      </div>
    </article>
  );
}

export function StatCards() {
  const { savedTrips, upcomingDate, upcomingCity, upcomingNote } =
    dashboardSummary;
  const total = formatInr(dashboardSummary.totalSpendInr);
  const flights = formatInr(dashboardSummary.flightSpendInr);
  const hotels = formatInr(dashboardSummary.hotelSpendInr);

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <StatCardLayout
        label="Saved trips"
        meta="Synced with travel desk"
        icon={
          <StatIcon>
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
              <path strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" d="M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.25 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0111.186 0z" />
            </svg>
          </StatIcon>
        }
      >
        <p className="mt-2 text-3xl font-bold tracking-tight text-app-heading">
          {savedTrips}
        </p>
      </StatCardLayout>

      <StatCardLayout
        label="Upcoming travel"
        meta={upcomingNote}
        icon={
          <StatIcon tone="sky">
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
              <path strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
            </svg>
          </StatIcon>
        }
      >
        <p className="mt-2 text-lg font-bold tracking-tight text-app-heading sm:text-xl">
          {formatDisplayDate(upcomingDate)}
        </p>
        <p className="mt-1 text-sm font-medium text-app-fg">{upcomingCity}</p>
      </StatCardLayout>

      <StatCardLayout
        label="Total spend (YTD)"
        meta={`Flights ${flights} · Hotels ${hotels}`}
        icon={
          <StatIcon tone="emerald">
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
              <path strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.172-.879-1.172-2.303 0-3.182.96-.73 2.53-.73 3.396 0z" />
            </svg>
          </StatIcon>
        }
      >
        <p className="mt-2 text-2xl font-bold tracking-tight text-app-heading sm:text-3xl">
          {total}
        </p>
      </StatCardLayout>

      <StatCardLayout
        label="High-risk trips"
        icon={
          <StatIcon tone="amber">
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
              <path strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008z" />
            </svg>
          </StatIcon>
        }
      >
        <p className="mt-2 text-3xl font-bold tracking-tight text-app-heading">
          {dashboardSummary.highRiskTrips}
        </p>
        <p className="mt-1 text-xs font-medium text-app-success-fg">
          {dashboardSummary.riskStatus}
        </p>
      </StatCardLayout>
    </div>
  );
}
