import { useEffect } from 'react'

export default function BioModal({ member, onClose }) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
    }
  }, [onClose])

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/80 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${member.name} — full bio`}
    >
      <div
        className="bg-white border border-sk-border w-full max-w-[560px] max-h-[85vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-start gap-4 px-7 pt-7 pb-5 border-b border-sk-border shrink-0">
          <div>
            <div className="text-[9px] tracking-[0.16em] uppercase text-[#b5b0a8] mb-2">
              {member.id}
            </div>
            <div className="text-[20px] font-bold text-sk-black tracking-[-0.02em] leading-[1.1]">
              {member.name}
            </div>
            <div className="text-[11px] text-sk-mid tracking-[0.02em] mt-1.5">
              {member.role}
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="text-[18px] leading-none text-sk-mid hover:text-sk-black transition-colors shrink-0 -mt-1"
          >
            ✕
          </button>
        </div>

        <div className="px-7 py-6 overflow-y-auto">
          <div className="text-[8px] tracking-[0.2em] uppercase text-[#b5b0a8] mb-3">
            // bio
          </div>
          <p className="text-[12px] text-[#3a3a3a] leading-[1.8] font-light whitespace-pre-line">
            {member.bio}
          </p>
        </div>
      </div>
    </div>
  )
}
