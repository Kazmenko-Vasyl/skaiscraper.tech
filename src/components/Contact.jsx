import { contactInfo } from '../data/contact.js'

export default function Contact() {
  return (
    <section
      id="contact"
      className="px-6 md:px-12 py-32 bg-sk-black"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24 items-end">
        <div>
          <div className="text-[clamp(2.5rem,5vw,4.5rem)] font-bold tracking-[-0.04em] leading-[0.95] text-sk-white">
            Ready to
            <br />
            <span className="text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.25)]">
              fix what's
            </span>
            <br />
            broken?
          </div>
          <p className="text-[12px] text-[#555] leading-[1.8] font-light mt-8 max-w-[320px]">
            Tell us about your project. We'll respond within one business day
            with an honest assessment — no sales pitch.
          </p>
          <a
            href="mailto:skaiscraper.tech@gmail.com"
            className="inline-block mt-10 text-[11px] tracking-[0.18em] uppercase px-8 py-3.5 bg-sk-white text-sk-black no-underline font-bold hover:opacity-80 transition-opacity"
          >
            skaiscraper.tech@gmail.com
          </a>
        </div>

        <div>
          {contactInfo.map((item, i) => (
            <div
              key={item.label}
              className={`flex justify-between items-center py-4 border-b border-[#1e1e1e] ${
                i === 0 ? 'border-t border-[#1e1e1e]' : ''
              }`}
            >
              <span className="text-[9px] tracking-[0.2em] uppercase text-[#3a3a3a]">
                {item.label}
              </span>
              <span className="text-[12px] text-[#777]">
                {item.href ? (
                  <a
                    href={item.href}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noreferrer' : undefined}
                    className="text-[#777] no-underline hover:text-sk-white transition-colors"
                  >
                    {item.value}
                  </a>
                ) : (
                  item.value
                )}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
