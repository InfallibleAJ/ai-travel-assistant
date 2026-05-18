import { DashboardHeader } from "@/components/dashboard/dashboard-header";
import { PlanSnapshotCard } from "@/components/dashboard/plan-snapshot-card";
import { RecentTripsCard } from "@/components/dashboard/recent-trips-card";
import { StatCards } from "@/components/dashboard/stat-cards";

export function TravelerDashboard() {
  return (
    <div className="flex flex-1 flex-col gap-8 pb-8 pt-2 md:gap-10">
      <DashboardHeader />
      <StatCards />
      <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
        <RecentTripsCard />
        <PlanSnapshotCard />
      </div>
    </div>
  );
}
