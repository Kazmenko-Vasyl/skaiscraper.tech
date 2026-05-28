export default function Nav() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 h-14 flex items-center justify-between px-6 md:px-12 bg-white/95 backdrop-blur-lg border-b border-sk-border">
      <a
        href="#"
        className="flex items-center gap-2.5 text-[12px] font-bold tracking-[0.18em] uppercase text-sk-black no-underline"
      >
        <span className="inline-block w-[7px] h-[7px] rounded-full bg-sk-black" />
        Skaiscraper
      </a>

      <ul className="hidden md:flex gap-10 items-center list-none">
        {[
          ['Team', '#team'],
          ['Services', '#services'],
          ['Process', '#process'],
        ].map(([label, href]) => (
          <li key={href}>
            <a
              href={href}
              className="text-[11px] tracking-nav uppercase text-sk-mid hover:text-sk-black transition-colors no-underline"
            >
              {label}
            </a>
          </li>
        ))}
      </ul>

      <a
        href="#contact"
        className="text-[11px] tracking-nav uppercase px-5 py-2 bg-sk-black text-sk-white no-underline hover:opacity-75 transition-opacity"
      >
        Get in touch
      </a>
    </nav>
  )
}
