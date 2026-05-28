export default function PhotoPlaceholder({ initials }) {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center gap-2.5">
      <div className="w-14 h-14 rounded-full border border-[#2a2a2a] flex items-center justify-center text-[20px] font-bold text-[#333] tracking-[-0.02em]">
        {initials}
      </div>
      <div className="text-[9px] tracking-[0.18em] uppercase text-[#2e2e2e]">
        Photo · coming soon
      </div>
    </div>
  )
}
