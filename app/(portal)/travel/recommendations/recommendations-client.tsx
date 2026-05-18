"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import {
  buildMockRecommendations,
  getDemoTravelRequest,
  parseTravelRequestFromSearch,
} from "@/lib/mock-options";
import type { FlightOption, TravelRequestInput } from "@/lib/types";

const STORAGE_KEY = "brd-travel-last-request";

function formatUsd(n: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(n);
}

type RequestSource = "query" | "session" | "demo";

function resolveRequest(sp: URLSearchParams): {
  request: TravelRequestInput;
  source: RequestSource;
} {
  const fromUrl = parseTravelRequestFromSearch(sp);
  if (fromUrl) {
    return { request: fromUrl, source: "query" };
  }
  if (typeof window !== "undefined") {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (raw) {
      const fromSession = parseTravelRequestFromSearch(
        new URLSearchParams(raw),
      );
      if (fromSession) {
        return { request: fromSession, source: "session" };
      }
    }
  }
  return { request: getDemoTravelRequest(), source: "demo" };
}

export function RecommendationsClient() {
  const searchParams = useSearchParams();
  const spString = searchParams.toString();

  const { request, source } = useMemo(
    () => resolveRequest(new URLSearchParams(spString)),
    [spString],
  );

  const options = useMemo(() => buildMockRecommendations(request), [request]);
  const [selected, setSelected] = useState<FlightOption | null>(null);

  const sourceBanner =
    source === "demo"
      ? "Showing the BRD demo itinerary (Hyderabad → Johannesburg). Submit your own request to replace this."
      : source === "session"
        ? "Loaded your last submitted request (saved in this browser). URL parameters override this when present."
        : null;

  return (
    <div className="flex w-full flex-col py-8 sm:py-10">
      {sourceBanner ? (
        <p className="mb-6 rounded-3xl border border-app-warn-border bg-app-warn-bg px-4 py-3 text-center text-sm leading-relaxed text-app-warn-fg sm:text-start">
          {sourceBanner}
        </p>
      ) : null}

      {selected ? (
        <div className="mb-6 rounded-3xl border border-app-border bg-app-highlight/90 px-4 py-3 text-sm text-app-highlight-fg shadow-[0_4px_24px_rgba(15,23,42,0.04)]">
          <p className="font-semibold">Selection recorded (POC)</p>
          <p className="mt-1 leading-relaxed">
            {selected.airline} — {formatUsd(selected.priceUsd)} ·{" "}
            {selected.routeLabel}. Next step in the product: approval, then mock
            booking and itinerary email.
          </p>
          <button
            type="button"
            className="mt-3 text-xs font-medium text-app-eyebrow underline decoration-indigo-300 underline-offset-2 hover:decoration-indigo-500"
            onClick={() => setSelected(null)}
          >
            Clear selection
          </button>
        </div>
      ) : null}

      <div className="mb-8 flex flex-col gap-4 text-center sm:flex-row sm:items-start sm:justify-between sm:text-start">
        <div className="min-w-0 flex-1">
          <p className="text-xs font-medium uppercase tracking-wide text-app-eyebrow">
            AI recommendations (mock)
          </p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight text-app-heading">
            Ranked options for your trip
          </h1>
          <p className="mt-2 text-sm text-app-muted">
            {request.origin} → {request.destination} · {request.departDate} –{" "}
            {request.returnDate} ·{" "}
            <span className="capitalize">{request.cabin}</span> · Budget{" "}
            {formatUsd(request.budgetUsd)}
          </p>
          {request.preferredAirlines ? (
            <p className="mt-1 text-sm text-app-muted">
              Preferences: {request.preferredAirlines}
            </p>
          ) : null}
        </div>
        <Link
          href="/travel/new"
          className="inline-flex min-h-12 shrink-0 items-center justify-center self-center rounded-full border-2 border-indigo-100 bg-white px-5 text-sm font-semibold text-app-eyebrow transition hover:border-indigo-200 hover:bg-app-wash sm:self-start"
        >
          New / edit request
        </Link>
      </div>

      <ol className="space-y-4">
        {options.map((opt) => {
          const isChosen = selected?.id === opt.id;
          return (
            <li key={opt.id}>
              <article
                className={`rounded-3xl border bg-app-surface/95 p-5 shadow-[0_4px_24px_rgba(15,23,42,0.06)] backdrop-blur-sm transition ${
                  isChosen
                    ? "border-indigo-300 ring-2 ring-indigo-200/80"
                    : "border-app-border hover:border-indigo-200/90"
                }`}
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-start sm:justify-between">
                  <div className="min-w-0 text-center sm:flex-1 sm:text-start">
                    <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
                      <span className="inline-flex h-8 min-w-8 items-center justify-center rounded-full bg-app-nav-active text-xs font-bold text-app-nav-active-fg">
                        #{opt.rank}
                      </span>
                      <h2 className="text-lg font-semibold text-app-heading">
                        {opt.airline}
                      </h2>
                      <span
                        className={
                          opt.policyStatus === "compliant"
                            ? "rounded-full bg-app-success-bg px-2.5 py-0.5 text-xs font-medium text-app-success-fg"
                            : "rounded-full bg-app-warn-bg px-2.5 py-0.5 text-xs font-medium text-app-warn-fg"
                        }
                      >
                        {opt.policyStatus === "compliant"
                          ? "Policy OK"
                          : "Needs review"}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-app-muted">
                      {opt.routeLabel} ·{" "}
                      {opt.stops === 0 ? "Nonstop" : `${opt.stops} stop`} ·{" "}
                      {opt.durationHours}h block time (demo)
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-app-muted">
                      {opt.notes}
                    </p>
                  </div>
                  <div className="flex flex-col items-center border-t border-app-border pt-4 sm:border-t-0 sm:pt-0 sm:text-end">
                    <p className="text-lg font-semibold text-app-eyebrow">
                      {formatUsd(opt.priceUsd)}
                    </p>
                    <p className="text-xs font-medium text-app-muted">
                      Match score {opt.matchScore}/100
                    </p>
                    <button
                      type="button"
                      onClick={() => setSelected(opt)}
                      className="mt-3 inline-flex min-h-12 w-full min-w-[8.5rem] items-center justify-center rounded-full bg-app-accent px-5 text-sm font-semibold text-app-accent-fg shadow-[0_4px_14px_rgba(99,102,241,0.3)] transition hover:bg-app-accent-hover sm:w-auto"
                    >
                      {isChosen ? "Selected" : "Select"}
                    </button>
                  </div>
                </div>
              </article>
            </li>
          );
        })}
      </ol>

      <p className="mt-8 text-center text-xs text-app-muted">
        Mock ranking for POC — replaces GDS + real AI in production.
      </p>
    </div>
  );
}
