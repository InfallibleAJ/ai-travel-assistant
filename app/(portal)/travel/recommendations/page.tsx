import { redirect } from "next/navigation";

/** Recommendations are integrated into the Trips planner workflow. */
export default function RecommendationsRedirectPage() {
  redirect("/travel/new");
}
