import LogoMark from './LogoMark.jsx'

const NAV_OFFSET = 56 // fixed nav height (h-14)

function scrollToSection(e, targetId) {
  e.preventDefault()
  if (!targetId) {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    return
  }
  const el = document.getElementById(targetId)
  if (!el) return
  const top = el.getBoundingClientRect().top + window.scrollY - NAV_OFFSET
  window.scrollTo({ top, behavior: 'smooth' })
}

export default function Nav() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 h-14 flex items-center justify-between px-6 md:px-12 bg-white/95 backdrop-blur-lg border-b border-sk-border">
      <a
        href="/"
        onClick={(e) => scrollToSection(e, null)}
        className="flex items-center gap-2.5 text-[12px] font-bold tracking-[0.18em] uppercase text-sk-black no-underline"
      >
        <LogoMark className="h-5 w-auto" />
        Skaiscraper
      </a>

      <ul className="hidden md:flex gap-10 items-center list-none">
        {[
          ['Team', 'team'],
          ['Services', 'services'],
          ['Process', 'process'],
        ].map(([label, id]) => (
          <li key={id}>
            <a
              href={`#${id}`}
              onClick={(e) => scrollToSection(e, id)}
              className="relative text-[11px] tracking-nav uppercase text-sk-mid hover:text-sk-black transition-colors no-underline after:content-[''] after:absolute after:left-0 after:-bottom-1.5 after:h-px after:w-full after:bg-sk-black after:origin-left after:scale-x-0 after:transition-transform after:duration-300 hover:after:scale-x-100"
            >
              {label}
            </a>
          </li>
        ))}
      </ul>

      <a
        href="#contact"
        onClick={(e) => scrollToSection(e, 'contact')}
        className="inline-flex items-center gap-2 text-[11px] tracking-nav uppercase px-5 py-2 bg-sk-black text-sk-white no-underline hover:opacity-75 transition-opacity"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-3.5 h-3.5"
          aria-hidden="true"
        >
          <rect width="20" height="16" x="2" y="4" rx="2" />
          <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
        </svg>
        Get in touch
      </a>
    </nav>
  )
}
