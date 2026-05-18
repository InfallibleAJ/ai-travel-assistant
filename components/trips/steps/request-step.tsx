import {
  formatPlannerDateShort,
  isParseComplete,
  tripCategories,
  type TripCategory,
} from "@/lib/mock-trip-planner";
import type { ParsedTripRequest } from "@/lib/parse-trip-request";

const inputClass =
  "w-full resize-y rounded-2xl border border-app-border bg-app-surface-soft px-4 py-3 text-sm leading-relaxed text-app-fg outline-none transition placeholder:text-app-muted/60 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-200/60";

type RequestStepProps = {
  tripText: string;
  category: TripCategory;
  parsed: ParsedTripRequest;
  onTripTextChange: (v: string) => void;
  onCategoryChange: (c: TripCategory) => void;
  onContinue: () => void;
};

function ParsedField({
  label,
  value,
  fromText,
}: {
  label: string;
  value: string;
  fromText: boolean;
}) {
  return (
    <li className="flex items-start justify-between gap-2 text-xs">
      <span className="text-app-muted">{label}</span>
      <span
        className={`text-right font-medium ${fromText ? "text-app-heading" : "text-app-muted"}`}
      >
        {value}
        {fromText ? "" : " (default)"}
      </span>
    </li>
  );
}

export function RequestStep({
  tripText,
  category,
  parsed,
  onTripTextChange,
  onCategoryChange,
  onContinue,
}: RequestStepProps) {
  const complete = isParseComplete(parsed);
  const { fieldsFromText } = parsed;

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-base font-semibold text-app-heading sm:text-lg">
          Tell me the trip
        </h3>
        <span
          className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${
            complete
              ? "bg-app-highlight text-app-highlight-fg"
              : "bg-app-warn-bg text-app-warn-fg"
          }`}
        >
          {complete ? "Parsed" : "Needs details"}
        </span>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(13rem,16rem)]">
        <label className="block text-sm">
          <span className="font-medium text-app-fg">Trip request</span>
          <textarea
            value={tripText}
            onChange={(e) => onTripTextChange(e.target.value)}
            rows={4}
            placeholder="e.g. Plan my trip from Delhi to Mumbai on 20 June, returning 23 June, 2 travellers, business class for a client meeting"
            className={`${inputClass} mt-1.5 min-h-[7.5rem]`}
          />
        </label>

        <aside className="rounded-2xl border border-indigo-100/90 bg-gradient-to-br from-indigo-50/40 to-white p-4">
          <p className="text-[10px] font-semibold uppercase tracking-wide text-app-eyebrow">
            Parsed from your text
          </p>
          <p className="mt-2 text-sm font-semibold text-app-heading">
            {parsed.routeLabel}
          </p>
          <ul className="mt-3 space-y-1.5 border-t border-indigo-100/80 pt-3">
            <ParsedField
              label="Depart"
              value={formatPlannerDateShort(parsed.departDate)}
              fromText={fieldsFromText.departDate}
            />
            <ParsedField
              label="Return"
              value={formatPlannerDateShort(parsed.returnDate)}
              fromText={fieldsFromText.returnDate}
            />
            <ParsedField
              label="Travellers"
              value={String(parsed.travelers)}
              fromText={fieldsFromText.travelers}
            />
            <ParsedField
              label="Cabin"
              value={parsed.cabin}
              fromText={fieldsFromText.cabin}
            />
            <ParsedField
              label="Trip type"
              value={category}
              fromText={
                parsed.suggestedCategory === category ||
                Boolean(parsed.purposeHint)
              }
            />
          </ul>
        </aside>
      </div>

      {parsed.warnings.length > 0 ? (
        <ul className="mt-4 space-y-1.5 rounded-2xl border border-app-warn-border bg-app-warn-bg/80 px-4 py-3">
          {parsed.warnings.map((w) => (
            <li key={w} className="text-xs leading-relaxed text-app-warn-fg">
              {w}
            </li>
          ))}
        </ul>
      ) : null}

      <div className="mt-4">
        <p className="text-xs font-medium text-app-muted">Trip type</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {tripCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => onCategoryChange(cat)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                category === cat
                  ? "bg-app-nav-active text-app-nav-active-fg shadow-sm"
                  : "border border-app-border bg-app-surface-soft text-app-muted hover:text-app-heading"
              }`}
            >
              {cat}
              {parsed.suggestedCategory === cat && category !== cat ? (
                <span className="ml-1 font-normal opacity-70">· from text</span>
              ) : null}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 flex flex-col items-end gap-2 border-t border-app-border pt-5">
        {!complete ? (
          <p className="text-xs text-app-muted">
            Add origin, destination, and departure date so we can continue.
          </p>
        ) : null}
        <button
          type="button"
          onClick={onContinue}
          disabled={!complete}
          className="inline-flex min-h-11 items-center justify-center rounded-full bg-app-accent px-8 text-sm font-semibold text-app-accent-fg shadow-[0_4px_14px_rgba(99,102,241,0.35)] transition hover:bg-app-accent-hover disabled:cursor-not-allowed disabled:opacity-50"
        >
          Continue to flights
        </button>
      </div>
    </div>
  );
}

