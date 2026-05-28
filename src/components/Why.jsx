import { whyItems } from '../data/why.js'

export default function Why() {
  return (
    <section className="px-6 md:px-12 py-28 bg-sk-white border-t border-sk-border">
      <span className="block text-[9px] tracking-section uppercase text-sk-mid mb-3">
        // 03 — Why Skaiscraper
      </span>
      <h2 className="text-[clamp(2rem,4vw,3.5rem)] font-bold tracking-[-0.04em] leading-none text-sk-black">
        Enterprise rigor.
        <br />
        <span className="text-transparent [-webkit-text-stroke:1.2px_#0c0c0c]">
          Mission focus.
        </span>
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-sk-border border border-sk-border mt-16">
        {whyItems.map((item) => (
          <div key={item.n} className="bg-sk-white px-8 py-10">
            <div className="text-[3.5rem] font-bold tracking-[-0.05em] text-sk-lighter leading-none mb-4">
              {item.n}
            </div>
            <div className="text-[13px] font-bold text-sk-black mb-1.5 tracking-[-0.02em]">
              {item.title}
            </div>
            <div className="text-[11px] text-sk-mid leading-[1.7] font-light">
              {item.desc}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
