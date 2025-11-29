export default function Footer() {
  const currentYear = new Date().getFullYear()

  const footerLinks = [
    { href: "#", label: "Privacy" },
    { href: "#", label: "Terms" },
    { href: "#", label: "Status" },
  ]

  const socialLinks = [
    { href: "#", label: "X" },
    { href: "#", label: "GitHub" },
    { href: "#", label: "LinkedIn" },
  ]

  return (
    <footer className="mt-16 border-t border-zinc-800 pb-10 pt-8">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-6 md:flex-row md:justify-between">
          {/* Left Side */}
          <div className="text-center md:text-left">
            <a href="/" className="text-lg font-bold tracking-tight text-zinc-50">
              Flow<span className="text-teal-400">Forge</span>
            </a>
            <p className="mt-1 text-sm text-zinc-500">© {currentYear} FlowForge. All rights reserved.</p>
          </div>

          {/* Right Side */}
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:gap-6">
            {/* Footer Links */}
            <nav className="flex items-center gap-4">
              {footerLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-sm text-zinc-400 transition-colors hover:text-zinc-50"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Separator (desktop only) */}
            <div className="hidden h-4 w-px bg-zinc-700 sm:block" />

            {/* Social Links */}
            <nav className="flex items-center gap-4">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-sm text-zinc-400 transition-colors hover:text-zinc-50"
                  aria-label={link.label}
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>
        </div>
      </div>
    </footer>
  )
}
