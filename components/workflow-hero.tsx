import Link from "next/link";
import { Fragment, type ReactNode } from "react";

const shadow =
  "shadow-[0_8px_30px_rgba(15,23,42,0.07),0_2px_8px_rgba(99,102,241,0.06)]";

function WaveBackdrop() {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]"
      aria-hidden
    >
      <svg
        className="absolute -bottom-1 left-0 w-full text-indigo-100/80"
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
      >
        <path
          fill="currentColor"
          d="M0,160 C320,260 640,60 960,120 C1200,170 1320,140 1440,100 L1440,320 L0,320 Z"
        />
      </svg>
      <svg
        className="absolute bottom-0 left-0 w-full text-sky-100/50"
        viewBox="0 0 1440 200"
        preserveAspectRatio="none"
      >
        <path
          fill="currentColor"
          d="M0,120 C400,40 800,180 1440,80 L1440,200 L0,200 Z"
        />
      </svg>
    </div>
  );
}

const steps = [
  {
    title: "Travel request",
    blurb: "Routes, dates, budget & cabin captured securely.",
    icon: (
      <path
        strokeWidth={1.6}
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 21.5s7.5-6.5 7.5-11a7.5 7.5 0 10-15 0c0 4.5 7.5 11 7.5 11Z M12 12.75a2.25 2.25 0 100-4.5 2.25 2.25 0 000 4.5Z"
      />
    ),
  },
  {
    title: "Context & policy",
    blurb: "Preferences and company rules applied before search.",
    icon: (
      <path
        strokeWidth={1.6}
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
      />
    ),
  },
  {
    title: "AI recommendations",
    blurb: "Ranked options with scores and policy badges (mock).",
    icon: (
      <path
        strokeWidth={1.6}
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9.813 15.5 12 11.77l2.063 3.73L18 14.25l-2.5 3.25L18 21l-3.937-.73L12 24l-2.063-3.73L6 21l1.5-3.5L5 14.25l3.937 1.25Z"
      />
    ),
  },
  {
    title: "Approval",
    blurb: "Approver picks an itinerary in one clear step.",
    icon: (
      <path
        strokeWidth={1.6}
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
      />
    ),
  },
  {
    title: "Booking & itinerary",
    blurb: "PNR, ticket, and confirmations — automated path.",
    icon: (
      <path
        strokeWidth={1.6}
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M16.5 10.5V6.75a4.5 4.5 0 00-9 0v3.75m-.75 11.25h10.5a.75.75 0 00.75-.75v-6.75a.75.75 0 00-.75-.75H5.25a.75.75 0 00-.75.75v6.75c0 .414.336.75.75.75z"
      />
    ),
  },
] as const;

function StepCard({
  title,
  blurb,
  icon,
  className,
}: {
  title: string;
  blurb: string;
  icon: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`relative z-[1] flex gap-3 rounded-2xl border border-indigo-100/90 bg-white/95 p-3.5 backdrop-blur-sm sm:gap-4 sm:rounded-3xl sm:p-4 ${shadow} ${className ?? ""}`}
    >
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-100 to-violet-100 text-indigo-600 sm:h-12 sm:w-12">
        <svg
          className="h-5 w-5 sm:h-6 sm:w-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          aria-hidden
        >
          {icon}
        </svg>
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold tracking-tight text-app-heading sm:text-base">
          {title}
        </p>
        <p className="mt-0.5 text-xs leading-relaxed text-app-muted sm:text-sm">
          {blurb}
        </p>
      </div>
    </div>
  );
}

/** Dashed curve only between step *i* and step *i+1* (snake layout). */
function StepConnector({ flip }: { flip: boolean }) {
  const d = flip
    ? "M 168 2 C 168 22 32 26 32 46"
    : "M 32 2 C 32 22 168 26 168 46";
  return (
    <div
      className="pointer-events-none relative z-0 mx-auto h-11 w-[min(100%,18rem)] shrink-0 sm:h-12"
      aria-hidden
    >
      <svg
        className="h-full w-full text-indigo-300"
        viewBox="0 0 200 48"
        preserveAspectRatio="none"
      >
        <path
          d={d}
          fill="none"
          stroke="currentColor"
          strokeWidth="2.25"
          strokeLinecap="round"
          strokeDasharray="5 7"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  );
}

function WorkflowSnake() {
  return (
    <div className="mx-auto flex w-full max-w-lg flex-col">
      {steps.map((s, i) => (
        <Fragment key={s.title}>
          <div
            className={`flex ${i % 2 === 0 ? "justify-start" : "justify-end"}`}
          >
            <StepCard
              title={s.title}
              blurb={s.blurb}
              icon={s.icon}
              className="w-[min(100%,19rem)]"
            />
          </div>
          {i < steps.length - 1 ? <StepConnector flip={i % 2 === 1} /> : null}
        </Fragment>
      ))}
    </div>
  );
}

export function WorkflowHero() {
  return (
    <section className="relative overflow-hidden rounded-3xl border border-indigo-100/70 bg-gradient-to-br from-white via-indigo-50/25 to-sky-50/35 md:rounded-[2rem]">
      <WaveBackdrop />
      <div className="relative p-5">
        <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-16 xl:gap-20">
          <div className="text-center lg:pt-4 lg:text-left">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-indigo-500/90 sm:text-xs">
              BRD Travel · proof of concept
            </p>
            <h1 className="mt-4 text-balance text-3xl font-bold leading-[1.15] tracking-tight text-app-heading sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]">
              AI workflow for corporate travel automation
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-pretty text-base leading-relaxed text-app-muted lg:mx-0 lg:text-lg">
              From the first request to ranked options and approval — one clear
              story for stakeholders, with each hand-off visible in the journey
              on the right.
            </p>
            <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:justify-center lg:justify-start">
              <Link
                href="/travel/new"
                className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-app-accent px-8 text-sm font-semibold text-app-accent-fg shadow-[0_4px_18px_rgba(99,102,241,0.35)] transition hover:bg-app-accent-hover"
              >
                Start a travel request
                <svg
                  className="h-4 w-4 transition group-hover:translate-x-0.5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden
                >
                  <path
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M13 7l5 5m0 0l-5 5m5-5H6"
                  />
                </svg>
              </Link>
              <Link
                href="/travel/new"
                className="inline-flex min-h-12 items-center justify-center rounded-full border-2 border-indigo-200/90 bg-white/90 px-7 text-sm font-semibold text-indigo-700 transition hover:border-indigo-300 hover:bg-white"
              >
                Plan a trip
              </Link>
            </div>
          </div>

          <div className="relative w-full">
            {/* Mobile: dashed spine + steps */}
            <div className="relative flex flex-col gap-4 border-l-2 border-dashed border-indigo-200/80 pl-5 lg:hidden">
              {steps.map((s) => (
                <div key={s.title} className="relative -left-[2px]">
                  <span className="absolute -left-[1.35rem] top-6 flex h-3 w-3 -translate-y-1/2 rounded-full border-2 border-indigo-300 bg-white" />
                  <StepCard
                    title={s.title}
                    blurb={s.blurb}
                    icon={s.icon}
                    className="ml-1"
                  />
                </div>
              ))}
            </div>

            {/* Desktop: snake + connectors only between neighbours */}
            <div className="hidden lg:block">
              <WorkflowSnake />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
