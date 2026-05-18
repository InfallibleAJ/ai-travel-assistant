import type { RiskLevel } from "@/lib/mock-dashboard";

export function riskBadgeClass(level: RiskLevel): string {
  switch (level) {
    case "low":
      return "bg-app-success-bg text-app-success-fg";
    case "medium":
      return "bg-app-warn-bg text-app-warn-fg";
    case "high":
      return "bg-red-50 text-red-700";
  }
}

export function riskLabel(level: RiskLevel): string {
  return level.charAt(0).toUpperCase() + level.slice(1);
}
