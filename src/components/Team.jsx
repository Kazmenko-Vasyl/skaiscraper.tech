import { useState } from 'react'
import { team } from '../data/team.js'
import PhotoPlaceholder from './PhotoPlaceholder.jsx'

export default function Team() {
  return (
    <section id="team" className="px-6 md:px-12 py-28 bg-sk-black">
      <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-6 md:gap-12 mb-16 pb-8 border-b border-sk-border-d">
        <div>
          <span className="block text-[9px] tracking-section uppercase text-[#555] mb-3">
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
        <p className="text-[11px] text-[#555] max-w-[280px] leading-[1.7] font-light tracking-[0.02em]">
          We don't have a long list of agency clients. We have 20+ years of
          shipping real software at scale — and one important project we
          believe in.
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
  const toggle = () => setFlipped((f) => !f)
  const onKey = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      toggle()
    }
  }

  return (
    <div
      className="flip-card cursor-pointer select-none"
      onClick={toggle}
      onKeyDown={onKey}
      role="button"
      tabIndex={0}
      aria-pressed={flipped}
      aria-label={`${member.name} — tap to ${flipped ? 'show photo' : 'show details'}`}
    >
      <div className={`flip-inner ${flipped ? 'is-flipped' : ''}`}>
        <CardFront member={member} />
        <CardBack member={member} />
      </div>
    </div>
  )
}

function CardFront({ member }) {
  const [first, ...rest] = member.name.split(' ')
  const last = rest.join(' ')

  return (
    <article className="flip-face bg-sk-black2 border border-sk-border-d overflow-hidden transition-colors duration-300 hover:border-[#404040]">
      <div className="w-full aspect-[3/4] bg-sk-black3 relative overflow-hidden flex items-end">
        {member.photo ? (
          <img
            src={member.photo}
            alt={member.name}
            className="w-full h-full object-cover grayscale"
          />
        ) : (
          <PhotoPlaceholder initials={member.initials} />
        )}
        <div className="absolute bottom-0 left-0 right-0 pt-4 pb-3.5 px-5 bg-gradient-to-b from-transparent to-black/85 flex justify-between items-end">
          <div className="text-[14px] font-bold text-sk-white tracking-[-0.02em] leading-[1.1]">
            {first}
            <br />
            {last}
          </div>
          <div className="text-right">
            <div className="text-[9px] tracking-[0.16em] uppercase text-[#555]">
              {member.id}
            </div>
            {member.linkedin && (
              <a
                href={member.linkedin}
                target="_blank"
                rel="noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="mt-1 inline-block text-[9px] tracking-[0.16em] uppercase text-[#888] hover:text-sk-white transition-colors no-underline"
              >
                LinkedIn ↗
              </a>
            )}
          </div>
        </div>
      </div>

      <div className="px-5 pt-6 pb-5 border-t border-sk-border-d">
        <div className="flex justify-between items-start mb-4 gap-3">
          <div className="text-[9px] tracking-[0.18em] uppercase text-[#555]">
            {member.role}
          </div>
          <div className="text-[8px] tracking-[0.2em] uppercase text-[#3d3d3d] shrink-0 pt-0.5">
            More ↻
          </div>
        </div>

        <CardField label="// current">
          <strong className="text-[#bbb] font-medium">
            {member.current.title}
          </strong>
          <br />
          {member.current.location}
        </CardField>

        <CardField label="// expertise">{member.expertise}</CardField>

        <CardField label={member.trackLabel}>{member.track}</CardField>

        <div className="flex flex-wrap gap-1.5 mt-5 pt-5 border-t border-sk-border-d">
          {member.tags.map((tag) => (
            <span
              key={tag}
              className="text-[8px] tracking-[0.14em] uppercase text-[#3d3d3d] border border-[#222] px-2 py-[3px]"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </article>
  )
}

function CardBack({ member }) {
  return (
    <article className="flip-face flip-face-back bg-sk-black2 border border-sk-border-d overflow-hidden flex flex-col">
      <div className="px-5 pt-5 pb-4 border-b border-sk-border-d flex justify-between items-start">
        <div className="text-[8px] tracking-[0.2em] uppercase text-[#888]">
          ↺ Back
        </div>
        <div className="text-right">
          <div className="text-[9px] tracking-[0.16em] uppercase text-[#555]">
            {member.id}
          </div>
          <div className="text-[14px] font-bold text-sk-white tracking-[-0.02em] leading-[1.1] mt-1">
            {member.name}
          </div>
        </div>
      </div>

      <div className="px-5 py-5 flex-1 flex flex-col gap-6">
        <div>
          <div className="text-[8px] tracking-[0.2em] uppercase text-[#3a3a3a] mb-2">
            // bio
          </div>
          <p className="text-[11px] text-[#999] leading-[1.7] font-light">
            {member.bio}
          </p>
        </div>

        {member.projects.length > 0 && (
          <div>
            <div className="text-[8px] tracking-[0.2em] uppercase text-[#3a3a3a] mb-3">
              // selected work
            </div>
            <ul className="flex flex-col">
              {member.projects.map((p, i) => (
                <li
                  key={p.name}
                  className={`grid grid-cols-[24px_1fr] gap-3 py-2.5 border-b border-[#222] ${
                    i === 0 ? 'border-t border-[#222]' : ''
                  }`}
                >
                  <span className="text-[10px] text-[#444] tracking-wider pt-px">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <div className="text-[11px] font-bold text-[#bbb] tracking-[-0.02em]">
                      {p.name}
                    </div>
                    <div className="text-[10px] text-[#777] leading-[1.6] font-light mt-0.5">
                      {p.desc}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}

        {member.linkedin && (
          <a
            href={member.linkedin}
            target="_blank"
            rel="noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="mt-auto self-start text-[10px] tracking-[0.18em] uppercase text-[#888] hover:text-sk-white transition-colors no-underline border-t border-[#222] pt-4 w-full"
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
      <div className="text-[8px] tracking-[0.2em] uppercase text-[#3a3a3a] mb-1">
        {label}
      </div>
      <div className="text-[11px] text-[#888] leading-[1.65] font-light">
        {children}
      </div>
    </div>
  )
}
