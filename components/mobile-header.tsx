"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navRoutes } from "@/lib/nav-routes";
import { NavIcon } from "@/components/nav-icon";
import { UserMenu } from "@/components/user-menu";

export function MobileHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-20 border-b border-app-border bg-app-surface/90 pt-[env(safe-area-inset-top)] backdrop-blur-md md:hidden">
      <div className="flex items-center justify-between gap-2 px-4 py-3">
        <Link href="/" className="flex min-w-0 items-center gap-2">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-app-accent text-app-accent-fg shadow-sm">
            <NavIcon name="sparkle" />
          </span>
          <span className="truncate text-sm font-semibold text-app-heading">
            BRD Travel
          </span>
        </Link>
        <UserMenu compact />
      </div>
      <nav
        className="flex gap-2 overflow-x-auto px-4 pb-3 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        aria-label="Main"
      >
        {navRoutes.map(({ href, label, match }) => {
          const active = match(pathname);
          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? "page" : undefined}
              className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition ${
                active
                  ? "bg-app-nav-active text-app-nav-active-fg shadow-sm"
                  : "bg-app-surface-soft text-app-muted hover:text-app-heading"
              }`}
            >
              {label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
