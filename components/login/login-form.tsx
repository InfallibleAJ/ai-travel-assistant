"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { demoLogin } from "@/lib/mock-auth";
import { SESSION_KEY } from "@/lib/session";

const inputClass =
  "mt-1.5 w-full min-h-11 rounded-2xl border border-app-border bg-app-surface-soft px-3 py-2.5 text-base text-app-fg outline-none transition placeholder:text-app-muted/60 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-200/60 sm:text-sm";

const cardShadow =
  "shadow-[0_8px_30px_rgba(15,23,42,0.07),0_2px_8px_rgba(99,102,241,0.06)]";

function BrandMark() {
  return (
    <div className="flex items-center gap-2.5">
      <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-500 text-white shadow-sm">
        <svg
          className="h-6 w-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          aria-hidden
        >
          <path
            strokeWidth={1.75}
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M9.813 15.5 12 11.77l2.063 3.73L18 14.25l-2.5 3.25L18 21l-3.937-.73L12 24l-2.063-3.73L6 21l1.5-3.5L5 14.25l3.937 1.25Z"
          />
        </svg>
      </span>
      <span className="text-lg font-semibold tracking-tight text-app-heading">
        BRD Travel
      </span>
    </div>
  );
}

function MicrosoftIcon() {
  return (
    <svg className="h-5 w-5 shrink-0" viewBox="0 0 21 21" aria-hidden>
      <rect x="1" y="1" width="9" height="9" fill="#f25022" />
      <rect x="11" y="1" width="9" height="9" fill="#7fba00" />
      <rect x="1" y="11" width="9" height="9" fill="#00a4ef" />
      <rect x="11" y="11" width="9" height="9" fill="#ffb900" />
    </svg>
  );
}

export function LoginForm() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    const fd = new FormData(e.currentTarget);
    const email = String(fd.get("email") ?? "").trim().toLowerCase();
    const password = String(fd.get("password") ?? "");

    if (
      email !== demoLogin.email.toLowerCase() ||
      password !== demoLogin.password
    ) {
      setError(
        "Invalid credentials. Use the demo email and password shown below.",
      );
      setSubmitting(false);
      return;
    }

    try {
      sessionStorage.setItem(
        SESSION_KEY,
        JSON.stringify({
          email: demoLogin.email,
          name: demoLogin.displayName,
          company: demoLogin.company,
          city: demoLogin.city,
          signedInAt: new Date().toISOString(),
        }),
      );
    } catch {
      /* ignore */
    }

    router.push("/");
  }

  return (
    <div
      className={`flex w-full max-w-md flex-col rounded-3xl border border-app-border bg-app-surface/95 p-6 backdrop-blur-sm sm:p-8 ${cardShadow}`}
    >
      <BrandMark />

      <div className="mt-8">
        <h2 className="text-xl font-semibold tracking-tight text-app-heading sm:text-2xl">
          Welcome back!
        </h2>
        <p className="mt-1.5 text-sm leading-relaxed text-app-muted">
          Sign in to continue to your travel assistant for{" "}
          <span className="font-medium text-app-fg">{demoLogin.company}</span>.
        </p>
      </div>

      <form onSubmit={onSubmit} className="mt-8 space-y-5">
        <label className="block text-sm">
          <span className="font-medium text-app-fg">Work email</span>
          <input
            name="email"
            type="email"
            autoComplete="email"
            required
            defaultValue={demoLogin.email}
            placeholder="name@company.co.in"
            className={inputClass}
          />
        </label>

        <label className="block text-sm">
          <span className="font-medium text-app-fg">Password</span>
          <div className="relative">
            <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-app-muted">
              <svg
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden
              >
                <path
                  strokeWidth={1.75}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15.75 5.25a3 3 0 013 3m3 0a6 6 0 01-7.029 5.912c-.563-.097-1.031.24-1.031.796v1.5m0 0v1.5m0-1.5h-1.5m1.5 0h1.5M9 12.75h6m-6 3h3m-3-6h.008v-.008H9V9.75Z"
                />
              </svg>
            </span>
            <input
              name="password"
              type="password"
              autoComplete="current-password"
              required
              defaultValue={demoLogin.password}
              className={`${inputClass} pl-10`}
            />
          </div>
          <p className="mt-1.5 text-xs text-app-muted">
            Demo password:{" "}
            <span className="font-mono text-app-fg">{demoLogin.passwordHint}</span>
          </p>
        </label>

        <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
          <label className="flex cursor-pointer items-center gap-2 text-app-muted">
            <input
              type="checkbox"
              name="remember"
              defaultChecked
              className="h-4 w-4 rounded border-app-border text-app-accent focus:ring-indigo-300"
            />
            Remember me
          </label>
          <button
            type="button"
            className="font-medium text-indigo-600 transition hover:text-indigo-700"
          >
            Forgot password?
          </button>
        </div>

        {error ? (
          <p className="text-sm font-medium text-app-danger" role="alert">
            {error}
          </p>
        ) : null}

        <button
          type="submit"
          disabled={submitting}
          className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-app-accent px-8 text-sm font-semibold text-app-accent-fg shadow-[0_4px_18px_rgba(99,102,241,0.35)] transition hover:bg-app-accent-hover disabled:opacity-70"
        >
          {submitting ? "Signing in…" : "Sign in"}
        </button>
      </form>

      <div className="my-6 flex items-center gap-3">
        <span className="h-px flex-1 bg-app-border" />
        <span className="text-xs font-medium uppercase tracking-wide text-app-muted">
          or
        </span>
        <span className="h-px flex-1 bg-app-border" />
      </div>

      <button
        type="button"
        className="inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded-full border-2 border-app-border bg-white px-6 text-sm font-semibold text-app-heading transition hover:border-indigo-200 hover:bg-app-wash"
      >
        <MicrosoftIcon />
        Sign in with Microsoft 365
      </button>

      <p className="mt-6 text-center text-xs leading-relaxed text-app-muted">
        POC only · no real authentication.{" "}
        <Link href="/" className="font-medium text-indigo-600 hover:text-indigo-700">
          Skip to dashboard
        </Link>
      </p>
    </div>
  );
}
