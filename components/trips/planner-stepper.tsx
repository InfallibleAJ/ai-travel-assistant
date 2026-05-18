import {
  plannerSteps,
  stepIndex,
  type PlannerStepId,
} from "@/lib/mock-trip-planner";

function StepIcon({ step }: { step: PlannerStepId }) {
  const paths: Record<PlannerStepId, string> = {
    request:
      "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z",
    flight: "M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5",
    stay: "M3.75 21h16.5M4.5 3h15m-1.5 18V6.75A2.25 2.25 0 0015.75 4.5h-7.5A2.25 2.25 0 006 6.75V21",
    approval:
      "M9 12.75 11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
  };
  return (
    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
      <path strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" d={paths[step]} />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
      <path strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
    </svg>
  );
}

type PlannerStepperProps = {
  activeStep: PlannerStepId;
  maxReachedStep: PlannerStepId;
  onStepClick: (step: PlannerStepId) => void;
};

export function PlannerStepper({
  activeStep,
  maxReachedStep,
  onStepClick,
}: PlannerStepperProps) {
  const maxIdx = stepIndex(maxReachedStep);

  return (
    <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {plannerSteps.map((step) => {
        const idx = stepIndex(step.id);
        const isActive = step.id === activeStep;
        const isComplete = idx < stepIndex(activeStep);
        const isReachable = idx <= maxIdx;

        return (
          <li key={step.id}>
            <button
              type="button"
              disabled={!isReachable}
              onClick={() => isReachable && onStepClick(step.id)}
              className={`w-full rounded-2xl border p-3 text-left transition ${
                isActive
                  ? "border-indigo-200 bg-gradient-to-br from-indigo-50/80 to-white shadow-sm ring-1 ring-indigo-100"
                  : isComplete
                    ? "border-emerald-200/80 bg-emerald-50/30 hover:border-emerald-300"
                    : isReachable
                      ? "border-app-border bg-app-surface-soft/60 hover:border-indigo-200"
                      : "cursor-not-allowed border-app-border/60 bg-app-surface-soft/40 opacity-60"
              }`}
            >
              <span
                className={`inline-flex h-8 w-8 items-center justify-center rounded-xl ${
                  isComplete
                    ? "bg-emerald-500 text-white"
                    : isActive
                      ? "bg-app-accent text-app-accent-fg"
                      : "bg-white text-app-muted"
                }`}
              >
                {isComplete ? <CheckIcon /> : <StepIcon step={step.id} />}
              </span>
              <p
                className={`mt-2 text-sm font-semibold ${
                  isActive ? "text-indigo-800" : "text-app-heading"
                }`}
              >
                {step.label}
              </p>
              <p className="text-[11px] text-app-muted">{step.subtitle}</p>
            </button>
          </li>
        );
      })}
    </ol>
  );
}
