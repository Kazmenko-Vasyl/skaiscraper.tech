import { useEffect, useState, Fragment } from 'react'
import PhillyLineSkyline from './PhillyLineSkyline.jsx'

const PREFIX = [
  { text: 'Enterprise', className: '' },
  { text: 'software,', className: 'text-transparent [-webkit-text-stroke:1.5px_#0c0c0c]' },
  { text: 'built to ', className: 'pl-6 md:pl-16' },
]
const PREFIX_OFFSETS = PREFIX.reduce((acc, s, i) => {
  acc.push((acc[i - 1] ?? 0) + (i === 0 ? 0 : PREFIX[i - 1].text.length))
  return acc
}, [])
const PREFIX_LEN = PREFIX.reduce((sum, s) => sum + s.text.length, 0)
const LINE_END_OFFSETS = [PREFIX_OFFSETS[1], PREFIX_OFFSETS[2]] // ends of line 1 & 2

const WORDS = ['last.', 'scale.', 'ship.', 'evolve.']

const TYPE_MS = 55
const DELETE_MS = 32
const HOLD_MS = 1900
const LINE_END_PAUSE_MS = 280
const INITIAL_DELAY_MS = 400

export default function Hero() {
  const { prefix, wordIndex, word } = useCyclingHeadline()
  const prefixComplete = prefix >= PREFIX_LEN

  return (
    <section className="hero min-h-screen pt-14 grid grid-rows-[1fr_auto] bg-sk-white relative overflow-hidden">
      <div className="absolute left-1/2 -translate-x-1/2 top-14 md:top-16 w-full max-w-[1440px] z-0 pointer-events-none sk-skyline-reveal">
        <PhillyLineSkyline className="w-full h-auto sk-skyline-mask" />
      </div>

      <div className="relative z-[2] flex flex-col justify-center px-6 md:px-12 pt-20 pb-12 md:translate-y-16">
        <div className="sk-anim-up-1 flex items-center gap-3 text-[10px] tracking-section uppercase text-sk-mid mb-10 before:content-[''] before:w-8 before:h-px before:bg-sk-mid">
          Philadelphia, PA · Custom software · skaiscraper.tech
        </div>

        <h1
          aria-label="Enterprise software, built to last."
          className="font-bold tracking-[-0.04em] leading-[0.95] text-sk-black mb-12 max-w-[1000px] text-[2.2rem] md:text-[clamp(2.6rem,5.5vw,4.75rem)]"
        >
          <span aria-hidden="true">
            {PREFIX.map((seg, idx) => {
              const start = PREFIX_OFFSETS[idx]
              const vis = Math.max(0, Math.min(seg.text.length, prefix - start))
              if (vis === 0) return null
              const complete = prefix >= start + seg.text.length
              const caretHere = !prefixComplete && !complete
              return (
                <Fragment key={idx}>
                  <span className={seg.className}>
                    {seg.text.slice(0, vis)}
                    {caretHere && <Caret />}
                  </span>
                  {complete && idx < PREFIX.length - 1 && <br />}
                </Fragment>
              )
            })}
            {prefixComplete && (
              <span>
                {WORDS[wordIndex].slice(0, word)}
                <Caret />
              </span>
            )}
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
            Legacy modernization, full-stack development & QA automation,
            built and tested at enterprise scale.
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

function useCyclingHeadline() {
  const [state, setState] = useState({ prefix: 0, wordIndex: 0, word: 0 })

  useEffect(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setState({ prefix: PREFIX_LEN, wordIndex: 0, word: WORDS[0].length })
      return
    }

    let cancelled = false
    let timer
    let prefix = 0
    let wordIndex = 0
    let word = 0
    let phase = 'prefix' // 'prefix' | 'type' | 'hold' | 'delete'

    const tick = () => {
      if (cancelled) return

      if (phase === 'prefix') {
        prefix += 1
        setState({ prefix, wordIndex, word })
        if (prefix >= PREFIX_LEN) {
          phase = 'type'
          timer = setTimeout(tick, LINE_END_PAUSE_MS)
        } else {
          const atLineEnd = LINE_END_OFFSETS.includes(prefix)
          timer = setTimeout(tick, atLineEnd ? LINE_END_PAUSE_MS : TYPE_MS)
        }
      } else if (phase === 'type') {
        word += 1
        setState({ prefix, wordIndex, word })
        if (word >= WORDS[wordIndex].length) {
          phase = 'hold'
          timer = setTimeout(tick, HOLD_MS)
        } else {
          timer = setTimeout(tick, TYPE_MS)
        }
      } else if (phase === 'hold') {
        phase = 'delete'
        timer = setTimeout(tick, DELETE_MS)
      } else if (phase === 'delete') {
        word -= 1
        setState({ prefix, wordIndex, word })
        if (word <= 0) {
          wordIndex = (wordIndex + 1) % WORDS.length
          phase = 'type'
          timer = setTimeout(tick, TYPE_MS + 160)
        } else {
          timer = setTimeout(tick, DELETE_MS)
        }
      }
    }

    timer = setTimeout(tick, INITIAL_DELAY_MS)
    return () => {
      cancelled = true
      clearTimeout(timer)
    }
  }, [])

  return state
}
