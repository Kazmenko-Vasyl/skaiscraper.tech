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
              className="text-[11px] tracking-nav uppercase text-sk-mid hover:text-sk-black transition-colors no-underline"
            >
              {label}
            </a>
          </li>
        ))}
      </ul>

      <a
        href="#contact"
        onClick={(e) => scrollToSection(e, 'contact')}
        className="text-[11px] tracking-nav uppercase px-5 py-2 bg-sk-black text-sk-white no-underline hover:opacity-75 transition-opacity"
      >
        Get in touch
      </a>
    </nav>
  )
}
