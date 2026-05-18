"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navRoutes } from "@/lib/nav-routes";
import { NavIcon } from "@/components/nav-icon";

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="sticky top-0 hidden h-dvh w-56 shrink-0 flex-col border-r border-app-border bg-app-surface/85 px-3 py-6 backdrop-blur-md md:flex lg:w-60">
      <Link
        href="/"
        className="mb-8 flex items-center gap-2.5 rounded-2xl px-2 py-1.5 transition hover:bg-app-surface-soft"
      >
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-app-accent text-app-accent-fg shadow-sm">
          <NavIcon name="sparkle" />
        </span>
        <span className="text-sm font-semibold tracking-tight text-app-heading">
          BRD Travel
        </span>
      </Link>
      <nav className="flex flex-1 flex-col gap-1" aria-label="Main">
        {navRoutes.map(({ href, label, match, icon }) => {
          const active = match(pathname);
          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? "page" : undefined}
              className={`flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-medium transition ${
                active
                  ? "bg-app-nav-active text-app-nav-active-fg shadow-sm"
                  : "text-app-muted hover:bg-app-surface-soft hover:text-app-heading"
              }`}
            >
              <NavIcon name={icon} />
              {label}
            </Link>
          );
        })}
      </nav>
      <p className="mt-auto rounded-xl bg-app-surface-soft px-3 py-2 text-[10px] leading-snug text-app-muted">
        AI travel POC · secure workflow
      </p>
    </aside>
  );
}
