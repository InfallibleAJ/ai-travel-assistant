const shadow =
  "shadow-[0_8px_30px_rgba(15,23,42,0.07),0_2px_8px_rgba(99,102,241,0.06)]";

function WaveBackdrop() {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]"
      aria-hidden
    >
      <svg
        className="absolute -bottom-1 left-0 w-full text-indigo-100/80"
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
      >
        <path
          fill="currentColor"
          d="M0,160 C320,260 640,60 960,120 C1200,170 1320,140 1440,100 L1440,320 L0,320 Z"
        />
      </svg>
      <svg
        className="absolute bottom-0 left-0 w-full text-sky-100/50"
        viewBox="0 0 1440 200"
        preserveAspectRatio="none"
      >
        <path
          fill="currentColor"
          d="M0,120 C400,40 800,180 1440,80 L1440,200 L0,200 Z"
        />
      </svg>
    </div>
  );
}

export function LoginMarketing() {
  return (
    <section
      className={`relative flex min-h-[22rem] flex-col justify-between overflow-hidden rounded-3xl border border-indigo-100/70 bg-gradient-to-br from-white via-indigo-50/30 to-sky-50/40 p-6 sm:min-h-0 sm:p-8 lg:rounded-[2rem] lg:p-10 ${shadow}`}
    >
      <WaveBackdrop />

      <div className="relative">
        <p className="inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-white/90 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-indigo-600 backdrop-blur-sm">
          <svg
            className="h-3.5 w-3.5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            aria-hidden
          >
            <path
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9.813 15.5 12 11.77l2.063 3.73L18 14.25l-2.5 3.25L18 21l-3.937-.73L12 24l-2.063-3.73L6 21l1.5-3.5L5 14.25l3.937 1.25Z"
            />
          </svg>
          Enterprise travel · India POC
        </p>
        <h1 className="mt-6 text-balance text-3xl font-bold leading-[1.12] tracking-tight text-app-heading sm:text-4xl lg:text-[2.35rem]">
          Smarter travel.
          <br />
          Seamless experiences.
        </h1>
        <p className="mt-4 max-w-md text-pretty text-base leading-relaxed text-app-muted">
          AI-assisted corporate travel for Indian enterprises — domestic routes,
          GST-ready workflows, and policy-aware recommendations.
        </p>
      </div>

      <div
        className={`relative mt-10 rounded-2xl border border-indigo-100/90 bg-white/90 p-4 backdrop-blur-sm sm:p-5 ${shadow}`}
      >
        <p className="mt-2 text-sm font-semibold text-app-heading sm:text-base">
          Great to have you here — let&apos;s get you signed in
        </p>
        <p className="mt-1.5 text-xs leading-relaxed text-app-muted sm:text-sm">
          You&apos;re one step away from smarter trips: saved itineraries,
          instant domestic &amp; international requests, and AI-powered
          recommendations built for teams across India.
        </p>
      </div>
    </section>
  );
}
