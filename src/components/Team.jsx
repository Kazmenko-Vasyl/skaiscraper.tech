import { useState } from 'react'
import { team } from '../data/team.js'
import BioModal from './BioModal.jsx'

export default function Team() {
  return (
    <section id="team" className="px-6 md:px-12 py-28 bg-sk-black">
      <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-6 md:gap-12 mb-16 pb-8 border-b border-sk-border-d">
        <div>
          <span className="block text-[9px] tracking-section uppercase text-[#8a8a8a] mb-3">
            // 01 — The team
          </span>
          <h2 className="text-[clamp(2rem,4vw,3.5rem)] font-bold tracking-[-0.04em] leading-none text-sk-white">
            Big tech.
            <br />
            <span className="text-transparent [-webkit-text-stroke:1.2px_rgba(255,255,255,0.3)]">
              Public mission.
            </span>
          </h2>
        </div>
        <p className="text-[12px] text-[#ededed] max-w-[320px] leading-[1.7] font-light tracking-[0.02em]">
          Security first. Quality you can measure. Agile delivery that keeps you
          in the loop. That's the discipline two decades of shipping software at
          scale taught us — and what we bring to every project.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {team.map((member) => (
          <TeamCard key={member.id} member={member} />
        ))}
      </div>
    </section>
  )
}

function TeamCard({ member }) {
  const [flipped, setFlipped] = useState(false)
  const [bioOpen, setBioOpen] = useState(false)
  const toggle = () => setFlipped((f) => !f)
  const onKey = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      toggle()
    }
  }

  return (
    <>
      <div
        className="group flip-card cursor-pointer select-none transition-transform duration-300 ease-out hover:-translate-y-1.5"
        onClick={toggle}
        onKeyDown={onKey}
        role="button"
        tabIndex={0}
        aria-pressed={flipped}
        aria-label={`${member.name} — tap to ${flipped ? 'show photo' : 'show details'}`}
      >
        <div className={`flip-inner ${flipped ? 'is-flipped' : ''}`}>
          <CardFront member={member} onReadMore={() => setBioOpen(true)} />
          <CardBack member={member} />
        </div>
      </div>
      {bioOpen && (
        <BioModal member={member} onClose={() => setBioOpen(false)} />
      )}
    </>
  )
}

function CardFront({ member, onReadMore }) {
  return (
    <article className="flip-face bg-white border border-sk-border overflow-hidden transition-colors duration-300 hover:border-sk-mid flex flex-col h-full md:min-h-[720px]">
      <div className="px-5 pt-5 pb-5 flex-1 flex flex-col">
        <div className="flex justify-between items-center">
          <div className="text-[9px] tracking-[0.16em] uppercase text-[#b5b0a8]">
            {member.id}
          </div>
          <div className="flex items-center gap-1.5 text-[9px] tracking-[0.18em] uppercase text-sk-mid border border-sk-border px-2.5 py-1.5 transition-colors duration-300 group-hover:border-sk-black group-hover:text-sk-black">
            Flip
            <span className="text-[12px] leading-none inline-block transition-transform duration-500 group-hover:rotate-180">
              ↻
            </span>
          </div>
        </div>

        <div className="flex flex-col items-center text-center mt-3">
          <div className="w-28 h-28 rounded-full overflow-hidden border border-sk-border bg-sk-lighter">
            {member.photo ? (
              <img
                src={member.photo}
                alt={member.name}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-[24px] font-bold text-[#b5b0a8] tracking-[-0.02em]">
                {member.initials}
              </div>
            )}
          </div>
          <div className="mt-4 text-[16px] font-bold text-sk-black tracking-[-0.02em] leading-[1.15]">
            {member.name}
          </div>
          <div className="text-[11px] text-sk-mid tracking-[0.02em] leading-[1.45] mt-1.5">
            {member.role}
          </div>
          <div className="flex items-center gap-1.5 mt-2 text-[10px] text-sk-mid tracking-[0.02em]">
            <span className="text-[8px] text-[#b5b0a8]">◇</span>
            {member.current.location}
          </div>
        </div>

        <div className="mt-6 pt-5 border-t border-sk-border">
          <CardField label="// current">
            <strong className="text-[#2a2a2a] font-medium">
              {member.current.title}
            </strong>
          </CardField>

          <CardField label="// expertise">{member.expertise}</CardField>

          {member.track && (
            <CardField label={member.trackLabel}>{member.track}</CardField>
          )}
        </div>

        <div className="flex flex-wrap gap-1.5 mt-5 pt-5 border-t border-sk-border">
          {member.tags.map((tag) => (
            <span
              key={tag}
              className="text-[8px] tracking-[0.14em] uppercase text-sk-mid border border-sk-border px-2 py-[3px]"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-auto pt-7">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              onReadMore()
            }}
            onKeyDown={(e) => e.stopPropagation()}
            className="group w-full flex items-center justify-between gap-3 bg-sk-black text-sk-white border border-sk-black px-4 py-3.5 text-[10px] font-medium tracking-[0.18em] uppercase hover:bg-white hover:text-sk-black transition-colors duration-300"
          >
            <span>Read full bio</span>
            <span
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-1"
            >
              →
            </span>
          </button>
        </div>
      </div>
    </article>
  )
}

function CardBack({ member }) {
  const sections = [
    { label: '// experience', items: member.experience },
    { label: '// education', items: member.education },
    { label: '// certifications', items: member.certifications },
  ].filter((s) => s.items && s.items.length > 0)

  return (
    <article className="flip-face flip-face-back bg-white border border-sk-border overflow-hidden flex flex-col h-full md:min-h-[720px]">
      <div className="px-5 pt-5 pb-4 border-b border-sk-border flex justify-between items-start">
        <div className="flex items-center gap-1.5 text-[9px] tracking-[0.18em] uppercase text-sk-mid border border-sk-border px-2.5 py-1.5 transition-colors duration-300 group-hover:border-sk-black group-hover:text-sk-black">
          <span className="text-[12px] leading-none inline-block transition-transform duration-500 group-hover:-rotate-180">
            ↺
          </span>
          Back
        </div>
        <div className="text-right">
          <div className="text-[9px] tracking-[0.16em] uppercase text-[#b5b0a8]">
            {member.id}
          </div>
          <div className="text-[14px] font-bold text-sk-black tracking-[-0.02em] leading-[1.1] mt-1">
            {member.name}
          </div>
        </div>
      </div>

      <div className="px-5 py-5 flex-1 flex flex-col gap-7">
        {sections.map((section) => (
          <div key={section.label}>
            <div className="text-[8px] tracking-[0.2em] uppercase text-[#b5b0a8] mb-3">
              {section.label}
            </div>
            <ul className="flex flex-col">
              {section.items.map((item, i) => (
                <li
                  key={item.name}
                  className={`py-2.5 border-b border-sk-border ${
                    i === 0 ? 'border-t border-sk-border' : ''
                  }`}
                >
                  <div className="text-[11px] font-bold text-[#2a2a2a] tracking-[-0.02em]">
                    {item.href ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="underline decoration-sk-border underline-offset-2 hover:decoration-sk-black transition-colors"
                      >
                        {item.name} ↗
                      </a>
                    ) : (
                      item.name
                    )}
                  </div>
                  <div className="text-[10px] text-[#6b6660] leading-[1.6] font-light mt-0.5">
                    {item.desc}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}

        {member.linkedin && (
          <a
            href={member.linkedin}
            target="_blank"
            rel="noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="mt-auto self-stretch text-center text-[10px] tracking-[0.18em] uppercase text-sk-black border border-sk-black py-3 hover:bg-sk-black hover:text-sk-white transition-colors no-underline"
          >
            Connect on LinkedIn ↗
          </a>
        )}
      </div>
    </article>
  )
}

function CardField({ label, children }) {
  return (
    <div className="mb-4 last:mb-0">
      <div className="text-[8px] tracking-[0.2em] uppercase text-[#b5b0a8] mb-1">
        {label}
      </div>
      <div className="text-[11px] text-[#4a4a4a] leading-[1.65] font-light">
        {children}
      </div>
    </div>
  )
}
