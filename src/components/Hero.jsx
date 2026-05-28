import { useEffect, useState, Fragment } from 'react'
import PhillyLineSkyline from './PhillyLineSkyline.jsx'

const SEGMENTS = [
  { text: 'Enterprise', className: '' },
  { text: 'software', className: 'text-transparent [-webkit-text-stroke:1.5px_#0c0c0c]' },
  { text: 'for the', className: 'pl-6 md:pl-16' },
  { text: 'public good.', className: '' },
]
const TOTAL_CHARS = SEGMENTS.reduce((sum, s) => sum + s.text.length, 0)
const SEGMENT_OFFSETS = SEGMENTS.reduce((acc, s, i) => {
  acc.push((acc[i - 1] ?? 0) + (i === 0 ? 0 : SEGMENTS[i - 1].text.length))
  return acc
}, [])

const PER_CHAR_MS = 55
const LINE_END_PAUSE_MS = 280
const INITIAL_DELAY_MS = 400

export default function Hero() {
  const visible = useTypewriter(TOTAL_CHARS)
  const activeIdx = findActiveSegment(visible)

  return (
    <section className="hero min-h-screen pt-14 grid grid-rows-[1fr_auto] bg-sk-white relative overflow-hidden">
      <div className="absolute inset-x-0 bottom-[32%] md:bottom-[34%] z-0 pointer-events-none sk-skyline-reveal">
        <PhillyLineSkyline className="w-full h-auto sk-skyline-mask" />
      </div>

      <div className="relative z-[2] flex flex-col justify-center px-6 md:px-12 pt-20 pb-12">
        <div className="sk-anim-up-1 flex items-center gap-3 text-[10px] tracking-section uppercase text-sk-mid mb-10 before:content-[''] before:w-8 before:h-px before:bg-sk-mid">
          Philadelphia, PA · Est. 2025 · skaiscraper.tech
        </div>

        <h1
          aria-label="Enterprise software for the public good."
          className="font-bold tracking-[-0.04em] leading-[0.95] text-sk-black mb-12 max-w-[1000px] text-[2.2rem] md:text-[clamp(2.6rem,5.5vw,4.75rem)]"
        >
          <span aria-hidden="true">
            {SEGMENTS.map((seg, idx) => {
              const start = SEGMENT_OFFSETS[idx]
              const segVisible = Math.max(0, Math.min(seg.text.length, visible - start))
              const isComplete = visible >= start + seg.text.length
              const isActive = idx === activeIdx
              if (segVisible === 0) return null
              return (
                <Fragment key={idx}>
                  <span className={seg.className}>
                    {seg.text.slice(0, segVisible)}
                    {isActive && <Caret />}
                  </span>
                  {isComplete && idx < SEGMENTS.length - 1 && <br />}
                </Fragment>
              )
            })}
          </span>
        </h1>
      </div>

      <div className="sk-anim-up-3 grid grid-cols-2 md:grid-cols-3 border-t border-sk-border mt-auto relative z-[2]">
        <div className="px-6 md:px-10 py-8 border-r border-sk-border">
          <div className="text-[9px] tracking-section uppercase text-sk-mid mb-2.5">
            // combined experience
          </div>
          <div className="text-[2.4rem] font-bold tracking-[-0.04em] leading-none">
            20+
          </div>
          <div className="mt-1.5 text-[11px] text-sk-mid leading-relaxed">
            years in enterprise software
          </div>
        </div>

        <div className="px-6 md:px-10 py-8 border-r border-sk-border last:border-r-0 md:border-r">
          <div className="text-[9px] tracking-section uppercase text-sk-mid mb-2.5">
            // what we do
          </div>
          <div className="text-[13px] text-sk-black leading-relaxed">
            Legacy modernization, full-stack development & QA automation for
            government and nonprofit organizations.
          </div>
        </div>

        <div className="px-6 md:px-10 py-8 col-span-2 md:col-span-1 border-t md:border-t-0 border-sk-border">
          <div className="text-[9px] tracking-section uppercase text-sk-mid mb-2.5">
            // where we come from
          </div>
          <div className="text-[13px] text-sk-black leading-relaxed">
            Engineers from Fiserv, Comcast, T-Mobile, and Nuix — bringing
            big-tech discipline to public-sector challenges.
          </div>
        </div>
      </div>
    </section>
  )
}

function Caret() {
  return <span className="sk-caret" aria-hidden="true" />
}

function findActiveSegment(visible) {
  if (visible === 0) return -1
  let idx = -1
  for (let i = 0; i < SEGMENTS.length; i++) {
    if (visible > SEGMENT_OFFSETS[i]) idx = i
  }
  return idx
}

function useTypewriter(total) {
  const [visible, setVisible] = useState(0)

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reduced) {
        setVisible(total)
        return
      }
    }

    let cancelled = false
    let i = 0
    let timer

    const tick = () => {
      if (cancelled || i >= total) return
      i += 1
      setVisible(i)
      const atLineEnd = isCharLineEnd(i)
      const delay = atLineEnd ? LINE_END_PAUSE_MS : PER_CHAR_MS
      timer = setTimeout(tick, delay)
    }

    timer = setTimeout(tick, INITIAL_DELAY_MS)
    return () => {
      cancelled = true
      clearTimeout(timer)
    }
  }, [total])

  return visible
}

function isCharLineEnd(charIndex) {
  for (let i = 0; i < SEGMENTS.length - 1; i++) {
    if (charIndex === SEGMENT_OFFSETS[i] + SEGMENTS[i].text.length) return true
  }
  return false
}
