export default function Pricing() {
  const tiers = [
    {
      name: "Starter",
      price: "$0",
      period: "",
      description: "For individuals trying FlowForge.",
      features: ["Up to 3 projects", "Basic focus timers", "Email support", "7-day history", "Mobile app access"],
      cta: "Get Started",
      highlighted: false,
    },
    {
      name: "Pro",
      price: "$12",
      period: "/ month",
      description: "For serious builders who want it all.",
      features: [
        "Unlimited projects",
        "AI task suggestions",
        "Advanced analytics",
        "Priority support",
        "Unlimited history",
        "Custom integrations",
      ],
      cta: "Start Free Trial",
      highlighted: true,
    },
    {
      name: "Team",
      price: "$29",
      period: "/ member / month",
      description: "For teams and startups scaling fast.",
      features: [
        "Everything in Pro",
        "Team dashboards",
        "Role-based permissions",
        "Slack integration",
        "SSO / SAML",
        "Dedicated support",
      ],
      cta: "Contact Sales",
      highlighted: false,
    },
  ]

  return (
    <section id="pricing" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-balance text-2xl font-bold tracking-tight text-zinc-50 sm:text-3xl lg:text-4xl">
            Simple, transparent pricing
          </h2>
          <p className="mt-4 text-pretty text-base text-zinc-400 sm:text-lg">
            Start free, upgrade when you&apos;re ready. No hidden fees, no surprises.
          </p>
        </div>

        {/* Pricing Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:mt-16 md:grid-cols-3 lg:gap-8">
          {tiers.map((tier, index) => (
            <div
              key={index}
              className={`relative flex flex-col rounded-2xl border p-8 ${
                tier.highlighted
                  ? "border-teal-500 bg-zinc-900/80 shadow-lg shadow-teal-500/20 md:-mt-2"
                  : "border-zinc-700/80 bg-zinc-900/70"
              }`}
            >
              {/* Popular Badge */}
              {tier.highlighted && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="rounded-full bg-teal-500 px-3 py-1 text-xs font-semibold text-zinc-950">
                    Most Popular
                  </span>
                </div>
              )}

              {/* Tier Header */}
              <div>
                <h3 className="text-lg font-semibold text-zinc-50">{tier.name}</h3>
                <div className="mt-4 flex items-baseline">
                  <span className="text-4xl font-bold text-zinc-50">{tier.price}</span>
                  {tier.period && <span className="ml-1 text-sm text-zinc-400">{tier.period}</span>}
                </div>
                <p className="mt-2 text-sm text-zinc-400">{tier.description}</p>
              </div>

              {/* Features */}
              <ul className="mt-6 flex-1 space-y-3">
                {tier.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start gap-3">
                    <svg
                      className={`mt-0.5 h-5 w-5 shrink-0 ${tier.highlighted ? "text-teal-400" : "text-cyan-400"}`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-sm text-zinc-300">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <a
                href="#"
                className={`mt-8 block w-full rounded-lg px-4 py-3 text-center text-sm font-semibold transition-colors ${
                  tier.highlighted
                    ? "bg-teal-500 text-zinc-950 hover:bg-teal-400"
                    : "border border-zinc-700 text-zinc-300 hover:border-zinc-600 hover:bg-zinc-800/50 hover:text-zinc-50"
                }`}
              >
                {tier.cta}
              </a>
            </div>
          ))}
        </div>

        {/* Trust Message */}
        <p className="mt-10 text-center text-sm text-zinc-500">
          All plans include a 14-day free trial. No credit card required.
        </p>
      </div>
    </section>
  )
}
