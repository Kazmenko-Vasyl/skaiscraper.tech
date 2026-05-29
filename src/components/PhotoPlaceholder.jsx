export default function PhotoPlaceholder({ initials }) {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center gap-2.5">
      <div className="w-14 h-14 rounded-full border border-[#d0ccc6] flex items-center justify-center text-[20px] font-bold text-[#b5b0a8] tracking-[-0.02em]">
        {initials}
      </div>
      <div className="text-[9px] tracking-[0.18em] uppercase text-[#b5b0a8]">
        Photo · coming soon
      </div>
    </div>
  )
}
