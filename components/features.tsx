export default function Features() {
  return (
    <section id="features" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-balance text-2xl font-bold tracking-tight text-zinc-50 sm:text-3xl lg:text-4xl">
            Everything you need to stay in flow
          </h2>
          <p className="mt-4 text-pretty text-base text-zinc-400 sm:text-lg">
            Powerful features designed for developers who want to ship faster without the chaos.
          </p>
        </div>

        <div className="mt-12 sm:mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
          {/* Feature 1 - Large card spanning 2 rows */}
          <div className="lg:row-span-2 group relative overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-900/60 p-6 lg:p-8 transition-all duration-300 hover:border-teal-500/50 hover:bg-zinc-900/80">
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-teal-500/10 to-transparent rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            <div className="relative">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-br from-teal-400 to-cyan-500 text-zinc-950 mb-5">
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                  />
                </svg>
              </div>

              <h3 className="text-xl font-bold text-zinc-50 mb-3">AI-Powered Planning</h3>
              <p className="text-zinc-400 leading-relaxed mb-6">
                Let FlowForge prioritize tasks based on impact and deadlines using intelligent suggestions. Never wonder
                what to work on next.
              </p>

              {/* Mini visualization */}
              <div className="space-y-3 mt-auto">
                <div className="flex items-center gap-3 p-3 rounded-xl bg-zinc-800/50 border border-zinc-700/50">
                  <div className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
                  <span className="text-sm text-zinc-300">Analyzing priorities...</span>
                  <span className="ml-auto text-xs text-teal-400 font-medium">AI</span>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-xl bg-zinc-800/50 border border-zinc-700/50">
                  <div className="w-2 h-2 rounded-full bg-cyan-400" />
                  <span className="text-sm text-zinc-300">Refactor auth module</span>
                  <span className="ml-auto text-xs text-zinc-500">#1</span>
                </div>
              </div>
            </div>
          </div>

          {/* Feature 2 - Focus Timer */}
          <div className="group relative overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-900/60 p-6 transition-all duration-300 hover:border-cyan-500/50 hover:bg-zinc-900/80">
            <div className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-cyan-500/20 text-cyan-400 mb-4">
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>

            <h3 className="text-lg font-bold text-zinc-50 mb-2">Focus Sessions</h3>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Built-in timers and streaks to keep you in the zone. Track deep work hours daily.
            </p>

            {/* Timer visual */}
            <div className="mt-5 flex items-center gap-3">
              <div className="flex items-center justify-center w-14 h-14 rounded-full border-2 border-cyan-500/50 bg-cyan-500/10">
                <span className="text-lg font-bold text-cyan-400 font-mono">25</span>
              </div>
              <div className="text-xs text-zinc-500">
                <div className="text-zinc-300 font-medium">Deep Work</div>
                <div>3 sessions today</div>
              </div>
            </div>
          </div>

          {/* Feature 3 - Team Visibility */}
          <div className="group relative overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-900/60 p-6 transition-all duration-300 hover:border-teal-500/50 hover:bg-zinc-900/80">
            <div className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-teal-500/20 text-teal-400 mb-4">
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
            </div>

            <h3 className="text-lg font-bold text-zinc-50 mb-2">Team Visibility</h3>
            <p className="text-sm text-zinc-400 leading-relaxed">
              See progress across your squad in real-time. Skip endless standups.
            </p>

            {/* Avatar stack */}
            <div className="mt-5 flex items-center">
              <div className="flex -space-x-2">
                {["PS", "DK", "SL", "MC"].map((initials, i) => (
                  <div
                    key={i}
                    className="w-8 h-8 rounded-full border-2 border-zinc-900 bg-gradient-to-br from-teal-400 to-cyan-500 flex items-center justify-center text-[10px] font-bold text-zinc-950"
                  >
                    {initials}
                  </div>
                ))}
              </div>
              <span className="ml-3 text-xs text-zinc-500">+12 more</span>
            </div>
          </div>

          {/* Feature 4 - Analytics (wide) */}
          <div className="md:col-span-2 group relative overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-900/60 p-6 transition-all duration-300 hover:border-cyan-500/50 hover:bg-zinc-900/80">
            <div className="flex flex-col sm:flex-row sm:items-start gap-5">
              <div className="flex-1">
                <div className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-gradient-to-br from-cyan-500/20 to-teal-500/20 text-cyan-400 mb-4">
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                    />
                  </svg>
                </div>

                <h3 className="text-lg font-bold text-zinc-50 mb-2">Advanced Analytics</h3>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  Understand where your time goes with detailed breakdowns. Spot bottlenecks and optimize your workflow
                  automatically.
                </p>
              </div>

              {/* Mini chart */}
              <div className="flex items-end gap-1.5 h-20">
                {[40, 65, 45, 80, 55, 90, 70].map((h, i) => (
                  <div
                    key={i}
                    className="w-5 sm:w-6 rounded-t-md bg-gradient-to-t from-teal-500 to-cyan-400 transition-all duration-300 group-hover:from-teal-400 group-hover:to-cyan-300"
                    style={{ height: `${h}%` }}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Feature 5 - Integrations */}
          <div className="group relative overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-900/60 p-6 transition-all duration-300 hover:border-teal-500/50 hover:bg-zinc-900/80">
            <div className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-teal-500/20 text-teal-400 mb-4">
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
            </div>

            <h3 className="text-lg font-bold text-zinc-50 mb-2">Dev Integrations</h3>
            <p className="text-sm text-zinc-400 leading-relaxed mb-4">
              Connect GitHub, Linear, Jira, and your favorite tools seamlessly.
            </p>

            {/* Integration badges */}
            <div className="flex flex-wrap gap-2">
              {["GitHub", "Linear", "Slack", "Jira"].map((tool) => (
                <span
                  key={tool}
                  className="px-2.5 py-1 text-xs font-medium rounded-full bg-zinc-800 text-zinc-400 border border-zinc-700"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
