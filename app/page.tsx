export default function Home() {
  return (
    <main className="bg-[#0A0A0A] text-white min-h-screen font-sans">
      {/* Nav */}
      <nav className="border-b border-white/10">
        <div className="max-w-[1200px] mx-auto px-6 py-4 flex items-center justify-between">
          <span className="text-sm font-semibold tracking-tight">
            CS Health Checker
          </span>
          <a
            href="#pricing"
            className="text-sm font-medium text-white/70 hover:text-white transition-colors"
          >
            Pricing
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-[1200px] mx-auto px-6 pt-24 pb-20">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-3 py-1 text-xs text-white/60 font-medium mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-[#3B82F6] inline-block" />
            AI-Powered Customer Success Intelligence
          </div>

          <h1 className="text-5xl sm:text-6xl font-bold tracking-tight leading-[1.1] mb-6">
            The AI analyst your
            <br />
            <span className="text-[#3B82F6]">CS team can&apos;t afford</span>
            <br />
            to hire
          </h1>

          <p className="text-lg text-white/60 leading-relaxed mb-10 max-w-2xl">
            CS Health Checker continuously monitors your customer portfolio and
            surfaces trajectory shifts, risk patterns, and growth hypotheses —
            before your team thinks to ask.
          </p>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <a
              href="#pricing"
              className="inline-flex items-center gap-2 bg-[#3B82F6] hover:bg-[#2563EB] text-white font-semibold px-6 py-3 rounded-lg transition-colors text-sm"
            >
              Get early access
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </a>
            <span className="text-sm text-white/40">
              Used by VP/Director-level CS teams
            </span>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="border-t border-white/10" />

      {/* Features */}
      <section className="max-w-[1200px] mx-auto px-6 py-20">
        <div className="mb-12">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#3B82F6] mb-3">
            Core capabilities
          </p>
          <h2 className="text-3xl font-bold tracking-tight">
            Stop waiting. Start knowing.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1 */}
          <div className="bg-white/[0.04] border border-white/10 rounded-2xl p-7 hover:border-white/20 transition-colors">
            <div className="w-10 h-10 rounded-lg bg-[#3B82F6]/10 flex items-center justify-center mb-5">
              <svg
                className="w-5 h-5 text-[#3B82F6]"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941"
                />
              </svg>
            </div>
            <h3 className="text-lg font-semibold mb-2">Trajectory Analysis</h3>
            <p className="text-white/55 text-sm leading-relaxed">
              Detect directional momentum across your entire book of business.
              Know which accounts are accelerating toward expansion — or quietly
              drifting toward churn — weeks in advance.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-white/[0.04] border border-white/10 rounded-2xl p-7 hover:border-white/20 transition-colors">
            <div className="w-10 h-10 rounded-lg bg-[#3B82F6]/10 flex items-center justify-center mb-5">
              <svg
                className="w-5 h-5 text-[#3B82F6]"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M7.5 14.25v2.25m3-4.5v4.5m3-6.75v6.75m3-9v9M6 20.25h12A2.25 2.25 0 0020.25 18V6A2.25 2.25 0 0018 3.75H6A2.25 2.25 0 003.75 6v12A2.25 2.25 0 006 20.25z"
                />
              </svg>
            </div>
            <h3 className="text-lg font-semibold mb-2">Pattern Detection</h3>
            <p className="text-white/55 text-sm leading-relaxed">
              Surface behavioral and usage patterns across cohorts that a human
              analyst would take weeks to find. Automatically correlate signals
              from product, support, and engagement data.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-white/[0.04] border border-white/10 rounded-2xl p-7 hover:border-white/20 transition-colors">
            <div className="w-10 h-10 rounded-lg bg-[#3B82F6]/10 flex items-center justify-center mb-5">
              <svg
                className="w-5 h-5 text-[#3B82F6]"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z"
                />
              </svg>
            </div>
            <h3 className="text-lg font-semibold mb-2">
              Hypothesis Generation
            </h3>
            <p className="text-white/55 text-sm leading-relaxed">
              Don&apos;t wait for a human to ask the right question. The AI
              generates testable hypotheses about your customers and delivers
              them with supporting evidence, ready for your team to act on.
            </p>
          </div>
        </div>
      </section>

      {/* Value prop banner */}
      <section className="border-t border-b border-white/10">
        <div className="max-w-[1200px] mx-auto px-6 py-16">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-8 md:gap-16">
            <div className="shrink-0">
              <p className="text-4xl font-bold text-[#3B82F6]">10x</p>
              <p className="text-sm text-white/40 mt-1">portfolio coverage</p>
            </div>
            <div className="w-px h-12 bg-white/10 hidden md:block shrink-0" />
            <div className="shrink-0">
              <p className="text-4xl font-bold text-[#3B82F6]">24/7</p>
              <p className="text-sm text-white/40 mt-1">continuous monitoring</p>
            </div>
            <div className="w-px h-12 bg-white/10 hidden md:block shrink-0" />
            <div>
              <p className="text-lg font-semibold leading-snug max-w-md">
                Instead of waiting for a human to ask the right question,{" "}
                <span className="text-[#3B82F6]">
                  it comes to you.
                </span>
              </p>
              <p className="text-sm text-white/50 mt-2">
                Built for VP and Director-level CS leaders and CS Ops teams who
                need analyst-grade insight without analyst headcount.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="max-w-[1200px] mx-auto px-6 py-20">
        <div className="mb-12 text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#3B82F6] mb-3">
            Pricing
          </p>
          <h2 className="text-3xl font-bold tracking-tight mb-3">
            Analyst-grade insight. Fraction of the cost.
          </h2>
          <p className="text-white/50 text-sm max-w-md mx-auto">
            A full-time CS analyst runs $80–120K/year. CS Health Checker starts
            at a fraction of that.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {/* Starter */}
          <div className="bg-white/[0.04] border border-white/10 rounded-2xl p-8">
            <p className="text-sm font-medium text-white/60 mb-1">Starter</p>
            <div className="flex items-end gap-1 mb-1">
              <span className="text-4xl font-bold">$1K</span>
              <span className="text-white/40 text-sm mb-1">/month</span>
            </div>
            <p className="text-xs text-white/30 mb-6">Up to 100 accounts</p>
            <ul className="space-y-3 mb-8">
              {[
                "Trajectory analysis",
                "Pattern detection",
                "Weekly digest reports",
                "Slack or email delivery",
              ].map((f) => (
                <li key={f} className="flex items-center gap-2.5 text-sm text-white/70">
                  <svg className="w-4 h-4 text-[#3B82F6] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  {f}
                </li>
              ))}
            </ul>
            <a
              href="#cta"
              className="block text-center text-sm font-semibold border border-white/20 hover:border-white/40 rounded-lg py-2.5 transition-colors"
            >
              Get started
            </a>
          </div>

          {/* Growth — featured */}
          <div className="bg-[#3B82F6]/10 border border-[#3B82F6]/40 rounded-2xl p-8 relative">
            <div className="absolute -top-3 left-6">
              <span className="bg-[#3B82F6] text-white text-xs font-semibold px-3 py-1 rounded-full">
                Most popular
              </span>
            </div>
            <p className="text-sm font-medium text-white/60 mb-1">Growth</p>
            <div className="flex items-end gap-1 mb-1">
              <span className="text-4xl font-bold">$5K</span>
              <span className="text-white/40 text-sm mb-1">/month</span>
            </div>
            <p className="text-xs text-white/30 mb-6">Unlimited accounts</p>
            <ul className="space-y-3 mb-8">
              {[
                "Everything in Starter",
                "Hypothesis generation",
                "Real-time alerts",
                "CRM & CS platform integrations",
                "Dedicated onboarding",
              ].map((f) => (
                <li key={f} className="flex items-center gap-2.5 text-sm text-white/70">
                  <svg className="w-4 h-4 text-[#3B82F6] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  {f}
                </li>
              ))}
            </ul>
            <a
              href="#cta"
              className="block text-center text-sm font-semibold bg-[#3B82F6] hover:bg-[#2563EB] text-white rounded-lg py-2.5 transition-colors"
            >
              Get started
            </a>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="cta" className="border-t border-white/10">
        <div className="max-w-[1200px] mx-auto px-6 py-20 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
            Your next renewal at risk
            <br />
            <span className="text-[#3B82F6]">is already showing signals.</span>
          </h2>
          <p className="text-white/50 text-base mb-8 max-w-md mx-auto">
            Get CS Health Checker on your portfolio and see what you&apos;ve
            been missing.
          </p>
          <a
            href="mailto:hello@cshealthchecker.com"
            className="inline-flex items-center gap-2 bg-[#3B82F6] hover:bg-[#2563EB] text-white font-semibold px-8 py-3.5 rounded-lg transition-colors text-sm"
          >
            Request early access
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10">
        <div className="max-w-[1200px] mx-auto px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <span className="text-sm font-semibold text-white/70">
            CS Health Checker
          </span>
          <span className="text-xs text-white/30">
            &copy; {new Date().getFullYear()} CS Health Checker. All rights reserved.
          </span>
        </div>
      </footer>
    </main>
  );
}
