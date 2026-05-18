/** Full-page login atmosphere — gradient mesh, route arcs, and soft depth. */
export function LoginBackdrop() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden
    >
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-indigo-50/70 to-sky-100/80" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(129,140,248,0.22),transparent_55%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_100%_100%,rgba(56,189,248,0.18),transparent_50%)]" />

      <div className="absolute inset-0 opacity-[0.35] [background-image:radial-gradient(circle_at_1px_1px,rgba(99,102,241,0.14)_1px,transparent_0)] [background-size:28px_28px]" />

      <div className="absolute -left-24 top-[8%] h-[28rem] w-[28rem] rounded-full bg-indigo-300/40 blur-3xl" />
      <div className="absolute -right-16 top-[18%] h-[32rem] w-[32rem] rounded-full bg-sky-300/35 blur-3xl" />
      <div className="absolute bottom-[5%] left-[20%] h-72 w-72 rounded-full bg-violet-200/45 blur-3xl" />
      <div className="absolute bottom-[20%] right-[8%] h-64 w-64 rounded-full bg-cyan-200/40 blur-3xl" />

      <svg
        className="absolute inset-0 h-full w-full text-indigo-300/25"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
      >
        <path
          d="M-40 520 C 200 380, 380 620, 620 480 S 980 340, 1180 420 S 1380 560, 1520 380"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeDasharray="8 14"
        />
        <path
          d="M-60 680 C 240 560, 520 720, 780 600 S 1100 480, 1500 620"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          strokeOpacity="0.6"
          strokeDasharray="6 12"
        />
        <circle cx="620" cy="480" r="5" fill="currentColor" fillOpacity="0.5" />
        <circle cx="1180" cy="420" r="4" fill="currentColor" fillOpacity="0.4" />
        <circle cx="780" cy="600" r="4" fill="currentColor" fillOpacity="0.35" />
      </svg>

      <svg
        className="absolute bottom-0 left-0 w-full text-indigo-200/50"
        viewBox="0 0 1440 280"
        preserveAspectRatio="none"
      >
        <path
          fill="currentColor"
          d="M0,140 C360,240 720,40 1080,120 C1260,160 1380,100 1440,80 L1440,280 L0,280 Z"
        />
      </svg>
      <svg
        className="absolute bottom-0 left-0 w-full text-sky-200/40"
        viewBox="0 0 1440 180"
        preserveAspectRatio="none"
      >
        <path
          fill="currentColor"
          d="M0,100 C480,20 960,160 1440,60 L1440,180 L0,180 Z"
        />
      </svg>

      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-indigo-200/80 to-transparent" />
    </div>
  );
}
