import {
  policyBadgeClass,
  policyBadgeLabel,
  type PolicyBadge,
} from "@/lib/mock-trip-planner";

export function PolicyBadge({ status }: { status: PolicyBadge }) {
  return (
    <span
      className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${policyBadgeClass(status)}`}
    >
      {policyBadgeLabel(status)}
    </span>
  );
}
