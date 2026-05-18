"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { guestProfile, readSession } from "@/lib/session";

export function DashboardHeader() {
  const [greetingName, setGreetingName] = useState<string>(guestProfile.name);

  useEffect(() => {
    const session = readSession();
    if (session?.name) setGreetingName(session.name);
  }, []);

  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p className="text-xs font-medium uppercase tracking-wide text-app-eyebrow">
          Dashboard
        </p>
        <h1 className="mt-1 text-2xl font-bold tracking-tight text-app-heading sm:text-3xl">
          Hello, {greetingName}
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-app-muted sm:text-base">
          Your travel program at a glance — trips, spend, and risk before you
          plan something new.
        </p>
      </div>
      <Link
        href="/travel/new"
        className="group inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-app-accent px-6 text-sm font-semibold text-app-accent-fg shadow-[0_4px_18px_rgba(99,102,241,0.35)] transition hover:bg-app-accent-hover sm:px-8"
      >
        Plan a new trip
        <svg
          className="h-4 w-4 transition group-hover:translate-x-0.5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          aria-hidden
        >
          <path
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M6 12h12m0 0l-4-4m4 4l-4 4"
          />
        </svg>
      </Link>
    </div>
  );
}
