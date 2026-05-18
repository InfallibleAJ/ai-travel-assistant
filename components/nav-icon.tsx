import type { NavIcon } from "@/lib/nav-routes";

const common = "h-5 w-5 shrink-0 stroke-current";

export function NavIcon({ name }: { name: NavIcon }) {
  switch (name) {
    case "home":
      return (
        <svg className={common} fill="none" viewBox="0 0 24 24" aria-hidden>
          <path
            strokeWidth={1.75}
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3 10.5 12 3l9 7.5V21a.75.75 0 0 1-.75.75H15a.75.75 0 0 1-.75-.75v-6h-4.5v6A.75.75 0 0 1 9 21.75H3.75A.75.75 0 0 1 3 21V10.5Z"
          />
        </svg>
      );
    case "trip":
      return (
        <svg className={common} fill="none" viewBox="0 0 24 24" aria-hidden>
          <path
            strokeWidth={1.75}
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 21.5s7.5-6.5 7.5-11a7.5 7.5 0 10-15 0c0 4.5 7.5 11 7.5 11Z"
          />
          <path
            strokeWidth={1.75}
            strokeLinecap="round"
            d="M12 12.75a2.25 2.25 0 100-4.5 2.25 2.25 0 000 4.5Z"
          />
        </svg>
      );
    case "sparkle":
      return (
        <svg className={common} fill="none" viewBox="0 0 24 24" aria-hidden>
          <path
            strokeWidth={1.75}
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M9.937 15.5 12 11.77l2.063 3.73L18 14.25l-2.5 3.25L18 21l-3.937-.73L12 24l-2.063-3.73L6 21l1.5-3.5L5 14.25l3.937 1.25Z"
          />
        </svg>
      );
    default:
      return null;
  }
}
