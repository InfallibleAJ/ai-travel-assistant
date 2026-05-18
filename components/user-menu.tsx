"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import {
  clearSession,
  getInitials,
  guestProfile,
  readSession,
  type TravelSession,
} from "@/lib/session";

type UserMenuProps = {
  compact?: boolean;
};

export function UserMenu({ compact = false }: UserMenuProps) {
  const router = useRouter();
  const menuId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [session, setSession] = useState<TravelSession | null>(null);
  const [mounted, setMounted] = useState(false);

  const refreshSession = useCallback(() => {
    setSession(readSession());
  }, []);

  useEffect(() => {
    setMounted(true);
    refreshSession();
  }, [refreshSession]);

  useEffect(() => {
    if (!open) return;

    function onPointerDown(e: MouseEvent) {
      if (!rootRef.current?.contains(e.target as Node)) {
        setOpen(false);
      }
    }

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }

    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const signedIn = Boolean(session);
  const name = session?.name ?? guestProfile.name;
  const email = session?.email ?? guestProfile.email;
  const company = session?.company ?? guestProfile.company;
  const city = session?.city ?? guestProfile.city;
  const initials = getInitials(name);

  function onLogout() {
    clearSession();
    setOpen(false);
    router.push("/login");
  }

  if (!mounted) {
    return (
      <div
        className={`flex items-center gap-2 rounded-full border border-app-border bg-app-surface-soft px-2 py-1.5 ${compact ? "min-w-[2.5rem]" : "min-w-[10rem]"}`}
        aria-hidden
      >
        <span className="h-8 w-8 shrink-0 rounded-full bg-indigo-100" />
        {!compact ? (
          <span className="h-4 flex-1 rounded bg-app-skeleton/80" />
        ) : null}
      </div>
    );
  }

  if (!signedIn) {
    return (
      <Link
        href="/login"
        className="inline-flex min-h-10 items-center justify-center rounded-full border-2 border-indigo-200/90 bg-white px-4 text-sm font-semibold text-indigo-700 transition hover:border-indigo-300 hover:bg-app-wash"
      >
        Sign in
      </Link>
    );
  }

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        id={`${menuId}-trigger`}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-controls={`${menuId}-menu`}
        onClick={() => setOpen((v) => !v)}
        className={`flex items-center gap-2 rounded-full border border-app-border bg-white/95 py-1.5 pl-1.5 pr-2.5 text-left shadow-sm transition hover:border-indigo-200 hover:bg-app-wash focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-200/80 ${compact ? "pr-2" : "pr-3"}`}
      >
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-violet-500 text-xs font-semibold text-white">
          {initials}
        </span>
        {!compact ? (
          <span className="hidden min-w-0 sm:block">
            <span className="block truncate text-sm font-semibold text-app-heading">
              {name}
            </span>
            <span className="block truncate text-[11px] text-app-muted">
              {company}
            </span>
          </span>
        ) : null}
        <svg
          className={`h-4 w-4 shrink-0 text-app-muted transition ${open ? "rotate-180" : ""}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          aria-hidden
        >
          <path
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M19.5 8.25l-7.5 7.5-7.5-7.5"
          />
        </svg>
      </button>

      {open ? (
        <div
          id={`${menuId}-menu`}
          role="menu"
          aria-labelledby={`${menuId}-trigger`}
          className="absolute right-0 z-50 mt-2 w-[min(100vw-2rem,18rem)] origin-top-right rounded-2xl border border-app-border bg-app-surface/98 p-2 shadow-[0_12px_40px_rgba(15,23,42,0.12)] backdrop-blur-md"
        >
          <div className="rounded-xl bg-app-surface-soft px-3 py-2.5">
            <p className="truncate text-sm font-semibold text-app-heading">
              {name}
            </p>
            <p className="mt-0.5 truncate text-xs text-app-muted">{email}</p>
            <p className="mt-1 text-xs text-app-muted">
              {company} · {city}
            </p>
          </div>

          <div className="my-2 h-px bg-app-border" role="none" />

          <button
            type="button"
            role="menuitem"
            onClick={onLogout}
            className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-app-fg transition hover:bg-red-50 hover:text-red-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-200/80"
          >
            <svg
              className="h-4 w-4 shrink-0"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              aria-hidden
            >
              <path
                strokeWidth={1.75}
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15m3 0l3-3m0 0l-3-3m3 3H9"
              />
            </svg>
            Log out
          </button>
        </div>
      ) : null}
    </div>
  );
}
