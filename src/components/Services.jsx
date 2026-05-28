import { services } from '../data/services.js'

export default function Services() {
  return (
    <section
      id="services"
      className="px-6 md:px-12 py-28 bg-sk-off border-t border-sk-border"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 md:items-end mb-20">
        <div>
          <span className="block text-[9px] tracking-section uppercase text-sk-mid mb-3">
            // 02 — Services
          </span>
          <h2 className="text-[clamp(2rem,4vw,3.5rem)] font-bold tracking-[-0.04em] leading-none text-sk-black">
            What we
            <br />
            build & fix.
          </h2>
        </div>
        <p className="text-[12px] text-sk-mid leading-[1.8] font-light max-w-[340px]">
          We don't do everything. We do a focused set of things exceptionally
          well — the things that matter most to organizations running outdated
          systems and critical missions.
        </p>
      </div>

      <div className="flex flex-col">
        {services.map((svc, i) => (
          <div
            key={svc.n}
            className={`group grid grid-cols-[40px_1fr] md:grid-cols-[56px_1fr_1fr_auto] gap-4 md:gap-8 items-start py-10 border-b border-sk-border ${
              i === 0 ? 'border-t border-sk-border' : ''
            }`}
          >
            <div className="text-[11px] text-sk-mid pt-1 tracking-wider">
              {svc.n}
            </div>
            <div className="text-[clamp(1rem,1.8vw,1.4rem)] font-bold tracking-[-0.03em] text-sk-black leading-[1.1] transition-[letter-spacing] duration-300 group-hover:tracking-[-0.01em]">
              {svc.name}
            </div>
            <div className="hidden md:block text-[11px] text-sk-mid leading-[1.75] font-light">
              {svc.desc}
            </div>
            <div className="hidden md:block text-[16px] text-sk-light pt-1 transition-all duration-200 group-hover:text-sk-black group-hover:translate-x-[3px] group-hover:-translate-y-[3px]">
              ↗
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
