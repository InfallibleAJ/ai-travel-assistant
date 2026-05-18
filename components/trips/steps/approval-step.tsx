"use client";

import { useState } from "react";
import { formatInr } from "@/lib/mock-dashboard";
import {
  computeTripEstimate,
  formatPlannerDates,
  getTripNights,
  perDiemInrPerDay,
  tripReadinessBase,
  type PlannerFlight,
  type PlannerHotel,
} from "@/lib/mock-trip-planner";

type ParsedTrip = ReturnType<
  typeof import("@/lib/mock-trip-planner").parseTripRequest
>;

type ApprovalStepProps = {
  parsed: ParsedTrip;
  category: string;
  userEmail: string;
  flight: PlannerFlight;
  hotel: PlannerHotel;
  onBack: () => void;
};

export function ApprovalStep({
  parsed,
  category,
  userEmail,
  flight,
  hotel,
  onBack,
}: ApprovalStepProps) {
  const [justification, setJustification] = useState("");
  const nights = getTripNights(parsed.departDate, parsed.returnDate);
  const { hotelTotal, perDiem, total } = computeTripEstimate(
    flight.priceInr,
    hotel.pricePerNightInr,
    nights,
  );
  const overBudget = total > tripReadinessBase.allocatedInr;
  const policyFlags =
    (flight.policyStatus !== "compliant" ? 1 : 0) +
    (hotel.policyStatus !== "compliant" ? 1 : 0) +
    (overBudget ? 1 : 0);

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-base font-semibold text-app-heading sm:text-lg">
          Trip summary &amp; policy review
        </h3>
        {policyFlags > 0 ? (
          <span className="rounded-full bg-app-warn-bg px-2.5 py-1 text-[11px] font-semibold text-app-warn-fg">
            {policyFlags} policy flag{policyFlags > 1 ? "s" : ""}
          </span>
        ) : (
          <span className="rounded-full bg-app-highlight px-2.5 py-1 text-[11px] font-semibold text-app-highlight-fg">
            All clear
          </span>
        )}
      </div>

      <div className="mt-4 overflow-hidden rounded-2xl border border-app-border">
        <div className="bg-gradient-to-r from-indigo-700 to-violet-700 px-4 py-3 text-white sm:px-5">
          <p className="text-sm font-semibold">
            {parsed.originShort} → {parsed.destinationShort}
          </p>
          <p className="mt-0.5 text-xs text-indigo-100">
            {formatPlannerDates(parsed.departDate, parsed.returnDate)} · {category} ·{" "}
            {userEmail}
          </p>
        </div>

        <div className="divide-y divide-app-border bg-white">
          <CostRow
            label="Flight"
            value={`${flight.airline} ${flight.flightCode} — ${formatInr(flight.priceInr)}`}
          />
          <CostRow
            label="Hotel"
            value={`${hotel.name} — ${formatInr(hotelTotal)} (${nights} nights)`}
          />
          <CostRow
            label="Per diem"
            value={`${nights} days × ${formatInr(perDiemInrPerDay)} = ${formatInr(perDiem)}`}
          />
          <div className="flex flex-wrap items-baseline justify-between gap-2 px-4 py-3 sm:px-5">
            <span className="text-sm font-semibold text-app-heading">Total estimate</span>
            <span className="text-base font-bold text-app-eyebrow">
              {formatInr(total)}{" "}
              <span className="text-sm font-normal text-app-muted">
                / {formatInr(tripReadinessBase.allocatedInr)} budget
              </span>
            </span>
          </div>
        </div>
      </div>

      <ul className="mt-4 space-y-2">
        <PolicyBar
          tone="success"
          text="Flight fare is within the domestic economy cap."
        />
        <PolicyBar
          tone={hotel.policyStatus === "compliant" ? "success" : "warn"}
          text={
            hotel.policyStatus === "compliant"
              ? "Hotel rate is within the lodging limit."
              : "Hotel rate requires manager review per lodging policy."
          }
        />
        <PolicyBar
          tone={overBudget ? "warn" : "success"}
          text={
            overBudget
              ? "Total trip cost exceeds budget allocation; manager approval required."
              : "Total trip cost is within the allocated budget."
          }
        />
      </ul>

      <div className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
        <p className="text-app-muted">
          <span className="font-medium text-app-fg">Cost center:</span>{" "}
          {tripReadinessBase.costCenter}
        </p>
        <p className="text-app-muted">
          <span className="font-medium text-app-fg">Approver:</span>{" "}
          {tripReadinessBase.approver}
        </p>
      </div>

      <label className="mt-4 block text-sm">
        <span className="font-medium text-app-fg">Justification for manager</span>
        <textarea
          value={justification}
          onChange={(e) => setJustification(e.target.value)}
          rows={3}
          placeholder="Optional — explain client visit or budget exception"
          className="mt-1.5 w-full resize-y rounded-2xl border border-app-border bg-app-surface-soft px-4 py-3 text-sm outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-200/60"
        />
      </label>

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
          className="inline-flex min-h-11 items-center justify-center rounded-full bg-app-accent px-8 text-sm font-semibold text-app-accent-fg shadow-[0_4px_14px_rgba(99,102,241,0.35)] transition hover:bg-app-accent-hover"
        >
          Submit for approval
        </button>
      </div>
    </div>
  );
}

function CostRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-2 px-4 py-3 sm:px-5">
      <span className="text-sm text-app-muted">{label}</span>
      <span className="text-right text-sm font-medium text-app-fg">{value}</span>
    </div>
  );
}

function PolicyBar({
  tone,
  text,
}: {
  tone: "success" | "warn";
  text: string;
}) {
  return (
    <li
      className={`rounded-xl px-3 py-2.5 text-xs font-medium sm:text-sm ${
        tone === "success"
          ? "bg-app-success-bg text-app-success-fg"
          : "bg-app-warn-bg text-app-warn-fg"
      }`}
    >
      {text}
    </li>
  );
}
