import { processSteps } from '../data/process.js'

export default function Process() {
  return (
    <section
      id="process"
      className="px-6 md:px-12 py-28 bg-sk-off border-t border-sk-border"
    >
      <div className="grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-12 md:gap-24 items-start">
        <div>
          <span className="block text-[9px] tracking-section uppercase text-sk-mid mb-3">
            // 04 — Process
          </span>
          <h2 className="text-[clamp(2rem,4vw,3.5rem)] font-bold tracking-[-0.04em] leading-none text-sk-black mb-6">
            No
            <br />
            surprises.
          </h2>
          <p className="text-[12px] text-sk-mid leading-[1.8] font-light">
            A clear, structured process so you always know where your project
            stands — and what comes next.
          </p>
        </div>

        <div className="flex flex-col">
          {processSteps.map((step, i) => (
            <div
              key={step.n}
              className={`grid grid-cols-[44px_1fr] gap-6 py-8 border-b border-sk-border items-start ${
                i === 0 ? 'border-t border-sk-border' : ''
              }`}
            >
              <div className="text-[11px] text-sk-mid tracking-wider pt-0.5">
                {step.n}
              </div>
              <div>
                <div className="text-[14px] font-bold tracking-[-0.03em] text-sk-black mb-1.5">
                  {step.name}
                </div>
                <div className="text-[11px] text-sk-mid leading-[1.7] font-light">
                  {step.desc}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
