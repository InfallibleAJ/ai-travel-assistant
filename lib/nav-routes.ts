export type NavIcon = "home" | "trip" | "sparkle";

export type NavItem = {
  href: string;
  label: string;
  match: (path: string) => boolean;
  icon: NavIcon;
};

export const navRoutes: NavItem[] = [
  { href: "/", label: "Dashboard", match: (p) => p === "/", icon: "home" },
  {
    href: "/travel/new",
    label: "Trips",
    match: (p) => p === "/travel/new" || p.startsWith("/travel/new/"),
    icon: "trip",
  },
];
