export default function Hero() {
  const tasks = [
    {
      name: "Refactor auth module",
      label: "In Progress",
      labelColor: "bg-teal-500/20 text-teal-300 border-teal-400/40",
      progress: 65,
    },
    {
      name: "Write API docs",
      label: "Blocked",
      labelColor: "bg-red-500/20 text-red-300 border-red-400/40",
      progress: 30,
    },
    {
      name: "Deploy staging env",
      label: "To Do",
      labelColor: "bg-zinc-500/20 text-zinc-300 border-zinc-400/40",
      progress: 0,
    },
    {
      name: "Review PR #142",
      label: "In Progress",
      labelColor: "bg-teal-500/20 text-teal-300 border-teal-400/40",
      progress: 80,
    },
  ]

  return (
    <section className="py-16 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left Content */}
          <div className="text-center lg:text-left">
            <h1 className="text-balance text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl lg:text-5xl">
              Ship faster. Focus better.{" "}
              <span className="bg-gradient-to-r from-teal-400 to-cyan-400 bg-clip-text text-transparent">
                Automate the rest.
              </span>
            </h1>
            <p className="mt-6 text-pretty text-lg text-zinc-400 sm:text-xl">
              FlowForge combines planning, tracking, and AI assistance into one dashboard so you can spend less time
              organizing and more time building.
            </p>

            {/* CTA Buttons */}
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center lg:justify-start">
              <a
                href="#pricing"
                className="inline-flex w-full items-center justify-center rounded-lg bg-teal-500 px-6 py-3 text-base font-semibold text-zinc-950 transition-colors hover:bg-teal-400 sm:w-auto"
              >
                Start Free Trial
              </a>
              <a
                href="#"
                className="inline-flex w-full items-center justify-center rounded-lg border border-zinc-700 bg-transparent px-6 py-3 text-base font-semibold text-zinc-300 transition-colors hover:border-zinc-600 hover:bg-zinc-800/50 hover:text-zinc-50 sm:w-auto"
              >
                <svg className="mr-2 h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z"
                    clipRule="evenodd"
                  />
                </svg>
                Watch Demo
              </a>
            </div>

            {/* Trust Text */}
            <p className="mt-4 text-sm text-zinc-500">No credit card required · 14-day free trial</p>
          </div>

          {/* Right Content - Mock Dashboard */}
          <div className="relative">
            <div className="rounded-2xl border border-zinc-700/60 bg-zinc-900/60 p-6 shadow-2xl shadow-teal-500/10 backdrop-blur-sm">
              {/* Dashboard Header */}
              <div className="mb-6 flex items-center justify-between">
                <h3 className="text-lg font-semibold text-zinc-50">Today&apos;s Focus</h3>
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-cyan-500/20 text-cyan-400">
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
              </div>

              {/* Task List */}
              <div className="space-y-4">
                {tasks.map((task, index) => (
                  <div
                    key={index}
                    className="rounded-xl border border-zinc-700/40 bg-zinc-800/50 p-4 transition-colors hover:border-zinc-600/60"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="truncate text-sm font-medium text-zinc-200">{task.name}</span>
                      <span
                        className={`shrink-0 rounded-full border px-2 py-0.5 text-xs font-medium ${task.labelColor}`}
                      >
                        {task.label}
                      </span>
                    </div>
                    <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-zinc-700/50">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-teal-500 to-cyan-500 transition-all duration-500"
                        style={{ width: `${task.progress}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Dashboard Footer */}
              <div className="mt-6 flex items-center justify-between border-t border-zinc-700/40 pt-4">
                <span className="text-xs text-zinc-500">4 tasks remaining</span>
                <span className="text-xs font-medium text-teal-400">AI suggestions available</span>
              </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -right-4 -top-4 -z-10 h-72 w-72 rounded-full bg-teal-500/10 blur-3xl" />
            <div className="absolute -bottom-8 -left-8 -z-10 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl" />
          </div>
        </div>
      </div>
    </section>
  )
}
