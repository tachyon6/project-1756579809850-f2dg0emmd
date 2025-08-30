export default function Home() {
  return (
    <div className="relative isolate min-h-dvh w-full overflow-hidden font-sans">
      {/* Decorative background */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 dot-grid opacity-40" />
        <div
          aria-hidden
          className="absolute -top-40 left-1/2 h-[52rem] w-[52rem] -translate-x-1/2 rounded-full opacity-30 blur-3xl"
          style={{
            background:
              "radial-gradient(closest-side, var(--color-brand-500), transparent 65%)",
          }}
        />
        <div
          aria-hidden
          className="absolute -bottom-40 right-1/4 h-[42rem] w-[42rem] rounded-full opacity-20 blur-3xl"
          style={{
            background:
              "radial-gradient(closest-side, var(--color-accent), transparent 60%)",
          }}
        />
      </div>

      {/* Nav */}
      <header className="sticky top-0 z-40 backdrop-blur-md supports-[backdrop-filter]:bg-background/60 border-b border-border/60">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <a href="#" className="flex items-center gap-3">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 text-white glow animate-float">
              {/* Brand mark */}
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path d="M12 3L3 9l9 6 9-6-9-6Z" fill="currentColor" opacity=".9" />
                <path d="M3 13.5l9 6 9-6" stroke="currentColor" strokeOpacity=".65" strokeWidth="2" />
              </svg>
            </span>
            <span className="text-lg font-semibold tracking-tight">claudable</span>
          </a>
          <div className="hidden items-center gap-2 sm:flex">
            <a href="#features" className="px-3 py-2 text-sm text-muted hover:text-foreground transition-colors">Features</a>
            <a href="#stories" className="px-3 py-2 text-sm text-muted hover:text-foreground transition-colors">Stories</a>
            <a href="#cta-bottom" className="px-3 py-2 text-sm text-muted hover:text-foreground transition-colors">Pricing</a>
          </div>
          <div className="flex items-center gap-2">
            <a
              href="#cta-bottom"
              className="relative rounded-xl bg-background/60 px-4 py-2 text-sm font-medium text-foreground ring-1 ring-border transition hover:bg-card"
            >
              Sign in
            </a>
            <a
              href="#cta-bottom"
              className="rounded-xl bg-gradient-to-r from-brand-600 to-brand-700 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-brand/20 transition hover:brightness-110"
            >
              Start free
            </a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <main>
        <section className="relative mx-auto max-w-7xl px-6 pb-16 pt-20 sm:pt-28">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-border/80 bg-background/70 px-3 py-1 text-xs text-muted backdrop-blur glow animate-fade-in">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-brand-500" />
              New: Elegant templates for Next.js 15
            </div>
            <h1 className="mt-6 text-balance text-4xl font-semibold tracking-tight sm:text-6xl">
              <span className="bg-gradient-to-br from-foreground via-foreground to-brand-500 bg-clip-text text-transparent">
                Build beautiful apps, faster
              </span>
            </h1>
            <p className="mt-4 text-pretty text-base leading-relaxed text-muted sm:text-lg">
              Claudable is a modern toolkit for crafting premium web experiences. Minimal, elegant, and engineered
              for conversion — from hero to handoff.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href="#cta-bottom"
                className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-brand-600 to-brand-700 px-6 py-3 text-sm font-semibold text-white glow-strong transition hover:translate-y-[-1px] hover:brightness-110"
              >
                Start free
                <svg className="size-4 transition-transform group-hover:translate-x-0.5" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <path d="M5 12h14M13 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
              <a
                href="#features"
                className="inline-flex items-center gap-2 rounded-xl bg-background/60 px-6 py-3 text-sm font-semibold text-foreground ring-1 ring-border transition hover:bg-card"
              >
                Explore features
              </a>
            </div>
            <p className="mt-3 text-xs text-muted">No credit card required. Get set up in minutes.</p>
          </div>

          {/* Social proof logos */}
          <div className="mx-auto mt-16 max-w-5xl">
            <p className="text-center text-xs uppercase tracking-wider text-muted">Trusted by product teams at</p>
            <div className="mt-5 grid grid-cols-2 items-center gap-6 opacity-80 sm:grid-cols-5">
              {[
                "figstack",
                "synapse",
                "pixelwave",
                "northstar",
                "veridian",
              ].map((name) => (
                <div
                  key={name}
                  className="flex h-12 items-center justify-center rounded-lg border border-border/70 bg-background/50 px-3 text-sm font-medium text-muted glow"
                >
                  {name}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Feature highlights */}
        <section id="features" className="mx-auto max-w-7xl px-6 py-10 sm:py-16">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-balance text-2xl font-semibold tracking-tight sm:text-4xl">Beautiful by default, flexible by design</h2>
            <p className="mt-3 text-muted sm:text-base">A minimal system with premium polish — everything you need to launch with confidence.</p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:mt-12 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "Elegant UI",
                desc: "Large type, soft shadows, and balanced spacing for an elevated feel.",
                icon: (
                  <svg viewBox="0 0 24 24" className="size-5" aria-hidden>
                    <path d="M5 5h14v6H5zM5 15h8v4H5z" fill="currentColor" opacity=".9" />
                  </svg>
                ),
              },
              {
                title: "Performance",
                desc: "Optimized layouts and assets — fast by default on every device.",
                icon: (
                  <svg viewBox="0 0 24 24" className="size-5" aria-hidden>
                    <path d="M12 3a9 9 0 100 18 9 9 0 000-18Zm0 2a7 7 0 110 14 7 7 0 010-14Zm4 5l-5 5-3-3" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                ),
              },
              {
                title: "Type‑safe",
                desc: "Modern TypeScript patterns that scale with your product.",
                icon: (
                  <svg viewBox="0 0 24 24" className="size-5" aria-hidden>
                    <path d="M4 6a2 2 0 012-2h12a2 2 0 012 2v12a2 2 0 01-2 2H6a2 2 0 01-2-2V6z" fill="currentColor" opacity=".08"/>
                    <path d="M7 9h10M7 12h10M7 15h7" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                ),
              },
              {
                title: "Secure",
                desc: "Best practices baked in — sane defaults and safe boundaries.",
                icon: (
                  <svg viewBox="0 0 24 24" className="size-5" aria-hidden>
                    <path d="M12 3l7 4v5c0 5-3.5 9-7 9s-7-4-7-9V7l7-4z" fill="currentColor" opacity=".1"/>
                    <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                ),
              },
            ].map((f) => (
              <div
                key={f.title}
                className="group relative overflow-hidden rounded-[var(--radius-card)] border border-border bg-card p-6 transition hover:translate-y-[-2px] hover:shadow-lg hover:shadow-brand/10"
              >
                <div className="absolute -inset-px bg-[radial-gradient(120px_120px_at_10%_0%,color-mix(in_oklab,var(--color-brand)_18%,transparent),transparent_60%)] opacity-0 transition-opacity group-hover:opacity-100" />
                <div className="relative flex items-center gap-3">
                  <span className="inline-flex size-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500/20 to-brand-700/20 text-brand-600 ring-1 ring-border">
                    {f.icon}
                  </span>
                  <h3 className="text-base font-semibold">{f.title}</h3>
                </div>
                <p className="relative mt-3 text-sm leading-relaxed text-muted">{f.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Testimonials */}
        <section id="stories" className="mx-auto max-w-7xl px-6 py-16">
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
            {[
              {
                quote:
                  "Claudable helped us ship a new marketing site in days — the polish is next‑level.",
                name: "Leah Kim",
                role: "Design Lead, Northstar",
              },
              {
                quote:
                  "The defaults feel premium and the code is clean. Our conversions jumped 28%.",
                name: "Marcus Vale",
                role: "PM, Pixelwave",
              },
              {
                quote:
                  "A perfect balance of minimalism and craft. It just makes our product feel better.",
                name: "Ana Rodríguez",
                role: "Founder, Synapse",
              },
            ].map((t, i) => (
              <figure
                key={t.name}
                className="relative overflow-hidden rounded-[var(--radius-card)] border border-border bg-card p-6 glow"
              >
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 inline-flex size-10 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-brand-700 text-white">
                    <span className="text-sm font-semibold">
                      {t.name
                        .split(" ")
                        .map((s) => s[0])
                        .slice(0, 2)
                        .join("")}
                    </span>
                  </div>
                  <blockquote className="text-pretty text-sm leading-relaxed text-foreground/95">
                    “{t.quote}”
                  </blockquote>
                </div>
                <figcaption className="mt-4 text-xs text-muted">
                  {t.name} • {t.role}
                </figcaption>
                {/* subtle highlight */}
                <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-gradient-to-br from-brand-500/15 to-brand-700/15 blur-3xl" />
              </figure>
            ))}
          </div>
        </section>

        {/* Final CTA */}
        <section id="cta-bottom" className="mx-auto max-w-7xl px-6 pb-20 sm:pb-28">
          <div className="relative overflow-hidden rounded-[calc(var(--radius-card)+2px)] border border-border bg-[radial-gradient(120%_120%_at_80%_-20%,color-mix(in_oklab,var(--color-brand)_22%,transparent),transparent_60%)] p-8 sm:p-12 glow-strong">
            <div className="max-w-3xl">
              <h3 className="text-balance text-2xl font-semibold tracking-tight sm:text-4xl">
                Ready to craft something beautiful with Claudable?
              </h3>
              <p className="mt-3 text-pretty text-muted sm:text-base">
                Start free today and upgrade when you’re ready. No lock‑in — just a better, faster way to launch.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#"
                  className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-brand-600 to-brand-700 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-brand/25 transition hover:translate-y-[-1px] hover:brightness-110"
                >
                  Create your account
                </a>
                <a
                  href="#"
                  className="inline-flex items-center justify-center rounded-xl bg-background/60 px-6 py-3 text-sm font-semibold text-foreground ring-1 ring-border transition hover:bg-card"
                >
                  Book a demo
                </a>
              </div>
            </div>
            <div className="pointer-events-none absolute -right-20 bottom-[-30%] hidden h-[28rem] w-[28rem] rounded-full bg-gradient-to-br from-brand-500/20 to-brand-700/20 blur-3xl sm:block" />
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border/70 py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 sm:flex-row">
          <p className="text-xs text-muted">© {new Date().getFullYear()} Claudable, Inc. All rights reserved.</p>
          <div className="flex items-center gap-4 text-xs text-muted">
            <a href="#" className="hover:text-foreground">Terms</a>
            <a href="#" className="hover:text-foreground">Privacy</a>
            <a href="#" className="hover:text-foreground">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
