import LogoMark from './LogoMark.jsx'

export default function Footer() {
  return (
    <footer className="bg-sk-black border-t border-[#1a1a1a] px-6 md:px-12 py-6 flex flex-col sm:flex-row justify-between items-center gap-3">
      <div className="flex items-center gap-2.5">
        <LogoMark className="h-4 w-auto text-[#777]" />
        <p className="text-[10px] text-[#777] tracking-[0.15em] uppercase">
          © 2025 Skaiscraper LLC · Philadelphia, PA
        </p>
      </div>
      <p className="text-[10px] text-[#777] tracking-[0.15em] uppercase">
        skaiscraper.tech
      </p>
    </footer>
  )
}
