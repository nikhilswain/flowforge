export default function Testimonials() {
  const testimonials = [
    {
      quote: "FlowForge cut our planning meetings in half. The team actually enjoys opening the dashboard now.",
      name: "Priya Sharma",
      role: "Engineering Manager, LoopStack",
      initials: "PS",
    },
    {
      quote: "As a solo dev, I finally stopped jumping between five different tools. Everything I need in one place.",
      name: "David Kim",
      role: "Indie Hacker",
      initials: "DK",
    },
    {
      quote: "The AI suggestions are freakishly good at surfacing what actually matters today.",
      name: "Sara López",
      role: "Product Lead, Hexa Labs",
      initials: "SL",
    },
    {
      quote: "We shipped 40% faster after switching to FlowForge. The focus timers are addictive.",
      name: "Marcus Chen",
      role: "CTO, Buildfast",
      initials: "MC",
    },
    {
      quote: "Finally, a tool that thinks like a developer. The GitHub integration is seamless.",
      name: "Emily Watson",
      role: "Senior Engineer, Stripe",
      initials: "EW",
    },
    {
      quote: "Our remote team feels more connected. The real-time dashboard changed how we work.",
      name: "Alex Rivera",
      role: "Founder, Nomad Labs",
      initials: "AR",
    },
  ]

  // Duplicate for seamless infinite scroll
  const duplicatedTestimonials = [...testimonials, ...testimonials]

  return (
    <section id="testimonials" className="py-16 sm:py-20 overflow-hidden">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-balance text-2xl font-bold tracking-tight text-zinc-50 sm:text-3xl lg:text-4xl">
            Loved by product teams and solo devs
          </h2>
          <p className="mt-4 text-pretty text-base text-zinc-400 sm:text-lg">
            Join thousands of developers who&apos;ve transformed how they work.
          </p>
        </div>
      </div>

      <div className="mt-12 sm:mt-16 relative">
        {/* Gradient fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-20 sm:w-32 bg-gradient-to-r from-zinc-950 to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-20 sm:w-32 bg-gradient-to-l from-zinc-950 to-transparent z-10 pointer-events-none" />

        {/* Scrolling container */}
        <div className="flex animate-marquee">
          {duplicatedTestimonials.map((testimonial, index) => (
            <div key={index} className="flex-shrink-0 w-[320px] sm:w-[380px] mx-3">
              <div className="h-full rounded-2xl border border-zinc-800 bg-zinc-900/80 p-6 backdrop-blur-sm">
                {/* Quote */}
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="h-4 w-4 text-teal-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>

                <blockquote className="flex-1">
                  <p className="text-sm leading-relaxed text-zinc-300">&ldquo;{testimonial.quote}&rdquo;</p>
                </blockquote>

                {/* Author */}
                <div className="mt-5 flex items-center gap-3 border-t border-zinc-800 pt-5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-teal-400 to-cyan-500 text-sm font-bold text-zinc-950">
                    {testimonial.initials}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-zinc-50">{testimonial.name}</p>
                    <p className="text-xs text-zinc-500">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
