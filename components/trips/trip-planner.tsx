"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { PlannerStepper } from "@/components/trips/planner-stepper";
import { ApprovalStep } from "@/components/trips/steps/approval-step";
import { FlightStep } from "@/components/trips/steps/flight-step";
import { RequestStep } from "@/components/trips/steps/request-step";
import { StayStep } from "@/components/trips/steps/stay-step";
import { TripReadinessSidebar } from "@/components/trips/trip-readiness-sidebar";
import { demoLogin } from "@/lib/mock-auth";
import {
  defaultTripRequest,
  isParseComplete,
  mockFlights,
  mockHotels,
  nextStep,
  parseTripRequest,
  quickActions,
  stepIndex,
  type PlannerStepId,
  type TripCategory,
} from "@/lib/mock-trip-planner";
import { guestProfile, readSession } from "@/lib/session";
import { applyCategoryToTripText } from "@/lib/trip-category-sync";

const cardClass =
  "rounded-2xl border border-app-border bg-app-surface/95 shadow-[0_4px_24px_rgba(15,23,42,0.06)] backdrop-blur-sm sm:rounded-3xl";

export function TripPlanner() {
  const [tripText, setTripText] = useState(defaultTripRequest);
  const [category, setCategory] = useState<TripCategory>("Client Meeting");
  const [userEmail, setUserEmail] = useState<string>(
    () => guestProfile.email as string,
  );
  const [activeStep, setActiveStep] = useState<PlannerStepId>("request");
  const [maxReachedStep, setMaxReachedStep] = useState<PlannerStepId>("request");
  const [selectedFlightId, setSelectedFlightId] = useState(mockFlights[0].id);
  const [selectedHotelId, setSelectedHotelId] = useState(mockHotels[0].id);
  const [categoryTouched, setCategoryTouched] = useState(false);

  const parsed = useMemo(() => parseTripRequest(tripText), [tripText]);
  const parseComplete = isParseComplete(parsed);
  const flight = useMemo(
    () => mockFlights.find((f) => f.id === selectedFlightId) ?? mockFlights[0],
    [selectedFlightId],
  );
  const hotel = useMemo(
    () => mockHotels.find((h) => h.id === selectedHotelId) ?? mockHotels[0],
    [selectedHotelId],
  );

  useEffect(() => {
    const session = readSession();
    if (session?.email) setUserEmail(session.email);
  }, []);

  useEffect(() => {
    if (!categoryTouched && parsed.suggestedCategory) {
      setCategory(parsed.suggestedCategory);
    }
  }, [parsed.suggestedCategory, categoryTouched]);

  const goToStep = useCallback((step: PlannerStepId) => {
    setActiveStep(step);
    setMaxReachedStep((prev) =>
      stepIndex(step) > stepIndex(prev) ? step : prev,
    );
  }, []);

  const advance = useCallback(
    (from: PlannerStepId) => {
      const n = nextStep(from);
      if (n) goToStep(n);
    },
    [goToStep],
  );

  function onReset() {
    setTripText(defaultTripRequest);
    setCategory("Client Meeting");
    setCategoryTouched(false);
    setActiveStep("request");
    setMaxReachedStep("request");
    setSelectedFlightId(mockFlights[0].id);
    setSelectedHotelId(mockHotels[0].id);
  }

  function onQuickPlan() {
    if (parseComplete) goToStep("flight");
    else setActiveStep("request");
  }

  function onRequestContinue() {
    if (parseComplete) advance("request");
  }

  function renderStepContent() {
    switch (activeStep) {
      case "request":
        return (
          <RequestStep
            tripText={tripText}
            category={category}
            parsed={parsed}
            onTripTextChange={(text) => {
              setTripText(text);
              setCategoryTouched(false);
            }}
            onCategoryChange={(c) => {
              setCategoryTouched(true);
              setCategory(c);
              setTripText((prev) => applyCategoryToTripText(prev, c));
            }}
            onContinue={onRequestContinue}
          />
        );
      case "flight":
        return (
          <FlightStep
            parsed={parsed}
            selectedFlightId={selectedFlightId}
            onSelectFlight={setSelectedFlightId}
            onBack={() => goToStep("request")}
            onContinue={() => advance("flight")}
          />
        );
      case "stay":
        return (
          <StayStep
            parsed={parsed}
            selectedHotelId={selectedHotelId}
            onSelectHotel={setSelectedHotelId}
            onBack={() => goToStep("flight")}
            onContinue={() => advance("stay")}
          />
        );
      case "approval":
        return (
          <ApprovalStep
            parsed={parsed}
            category={category}
            userEmail={userEmail}
            flight={flight}
            hotel={hotel}
            onBack={() => goToStep("stay")}
          />
        );
    }
  }

  return (
    <div className="flex flex-1 flex-col gap-6 pb-8 pt-2 lg:gap-8">
      <div className="flex flex-col gap-4 xl:flex-row xl:items-start xl:justify-between">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-app-eyebrow">
            Trip planner
          </p>
          <h1 className="mt-2 text-2xl font-bold tracking-tight text-app-heading sm:text-3xl">
            Business travel companion
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-app-muted sm:text-base">
            Plan the trip, compare prepared options, complete approval context,
            and download the itinerary — all in one flow.
          </p>
          <p className="mt-3 inline-flex items-center gap-2 text-xs font-medium text-app-success-fg">
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
              <path strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Company profile applied · {demoLogin.company}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link
            href="/"
            className="inline-flex min-h-10 items-center justify-center rounded-full border-2 border-indigo-100 bg-white px-4 text-sm font-semibold text-app-heading transition hover:border-indigo-200 hover:bg-app-wash"
          >
            My trips
          </Link>
          <button
            type="button"
            onClick={onReset}
            className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-full border-2 border-app-border bg-white px-4 text-sm font-semibold text-app-heading transition hover:border-indigo-200 hover:bg-app-wash"
          >
            Reset
          </button>
          <button
            type="button"
            onClick={onQuickPlan}
            className="inline-flex min-h-10 items-center justify-center gap-2 rounded-full bg-app-accent px-5 text-sm font-semibold text-app-accent-fg shadow-[0_4px_18px_rgba(99,102,241,0.35)] transition hover:bg-app-accent-hover"
          >
            Quick plan
          </button>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(17rem,20rem)] xl:gap-8">
        <div className="flex flex-col gap-6">
          <section className={`${cardClass} p-5 sm:p-6`}>
            <div className="flex gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-100 to-violet-100 text-indigo-600">
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
                  <path strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.5 12 11.77l2.063 3.73L18 14.25l-2.5 3.25L18 21l-3.937-.73L12 24l-2.063-3.73L6 21l1.5-3.5L5 14.25l3.937 1.25Z" />
                </svg>
              </span>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-app-eyebrow">
                  Assistant guidance
                </p>
                <p className="mt-1 text-base font-semibold text-app-heading">
                  {activeStep === "request"
                    ? "Ready to plan"
                    : activeStep === "approval"
                      ? "Review and submit"
                      : "Keep going"}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-app-muted">
                  {activeStep === "request"
                    ? "Describe the trip once. I will parse the route, price options, and keep the approval packet ready."
                    : activeStep === "flight"
                      ? "Pick a flight that fits policy and schedule. You can change it until you submit."
                      : activeStep === "stay"
                        ? "Choose lodging near your client office. Rates update the budget in real time."
                        : "Confirm costs, policy flags, and manager justification before submitting."}
                </p>
              </div>
            </div>
          </section>

          <section className={`${cardClass} p-5 sm:p-6`}>
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="text-base font-semibold text-app-heading sm:text-lg">
                  Build the itinerary
                </h2>
                <p className="mt-1 text-xs text-app-muted sm:text-sm">
                  Move through request, flight, stay, and approval without leaving
                  the planner.
                </p>
              </div>
              <span className="rounded-full bg-app-highlight px-3 py-1 text-[11px] font-semibold text-app-highlight-fg">
                Instant approval
              </span>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {quickActions.map((action) => (
                <button
                  key={action}
                  type="button"
                  className="rounded-full border border-app-border bg-app-surface-soft px-3 py-1.5 text-xs font-medium text-app-muted transition hover:border-indigo-200 hover:bg-white hover:text-app-heading"
                >
                  {action}
                </button>
              ))}
            </div>

            <div className="mt-6">
              <PlannerStepper
                activeStep={activeStep}
                maxReachedStep={maxReachedStep}
                onStepClick={goToStep}
              />
            </div>

            <div className="mt-8 border-t border-app-border pt-6">
              {renderStepContent()}
            </div>
          </section>
        </div>

        <TripReadinessSidebar
          parsed={parsed}
          userEmail={userEmail}
          activeStep={activeStep}
          flight={flight}
          hotel={hotel}
        />
      </div>
    </div>
  );
}
