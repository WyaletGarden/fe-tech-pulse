import Link from "next/link";

export default function HeroBanner() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden rounded-3xl bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 px-6 py-10 text-white shadow-sm sm:px-10 sm:py-14 lg:px-14 lg:py-16"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 -z-10 h-80 w-80 rounded-full bg-cyan-400/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 left-1/3 -z-10 h-72 w-72 rounded-full bg-blue-500/20 blur-3xl"
      />

      <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(17rem,0.72fr)] lg:gap-14">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-blue-100">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-cyan-300"
            />
            Technology, in focus
          </p>

          <h1
            id="hero-title"
            className="mt-6 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl"
          >
            Stay ahead of what moves tech forward.
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">
            TechPulse brings technology stories, fresh ideas, and market signals
            into one clear daily read.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/search"
              className="inline-flex min-h-11 items-center justify-center rounded-full bg-cyan-300 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-cyan-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-200"
            >
              Explore stories
            </Link>
            <Link
              href="/market"
              className="inline-flex min-h-11 items-center justify-center rounded-full border border-white/20 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              View market
            </Link>
          </div>
        </div>

        <div
          aria-label="Technology briefing preview"
          className="rounded-2xl border border-white/10 bg-white/[0.06] p-5 shadow-2xl shadow-slate-950/20 backdrop-blur sm:p-6"
        >
          <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cyan-200">
                The daily signal
              </p>
              <p className="mt-1 text-sm text-slate-300">
                A clearer view of what matters
              </p>
            </div>
            <span className="rounded-full border border-cyan-200/20 bg-cyan-200/10 px-2.5 py-1 text-xs font-medium text-cyan-100">
              TechPulse
            </span>
          </div>

          <div className="mt-5 space-y-3">
            {[
              { label: "Technology", detail: "Ideas shaping what comes next" },
              { label: "Markets", detail: "Signals behind the numbers" },
              { label: "Innovation", detail: "The stories worth your time" },
            ].map((item, index) => (
              <div
                key={item.label}
                className="flex items-center gap-4 rounded-xl border border-white/10 bg-slate-950/30 p-3.5"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10 text-sm font-semibold text-cyan-100">
                  0{index + 1}
                </span>
                <div className="min-w-0">
                  <p className="font-medium text-white">{item.label}</p>
                  <p className="mt-0.5 text-sm text-slate-400">
                    {item.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
