// Wide line-art Philadelphia skyline — thin outlines + fine window grids on a
// ground line, in the style of a minimalist skyline print. Original drawing
// (not a copy), featuring Philly's recognizable landmarks left → right:
// Ben Franklin Bridge · mid-rises · Liberty Place One & Two · Comcast Center ·
// Comcast Technology Center · City Hall · BNY Mellon · eastern mid-rises.
const GROUND = 320

export default function PhillyLineSkyline({ className = '' }) {
  return (
    <svg
      viewBox="0 0 1400 360"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMax meet"
      className={className}
      aria-hidden="true"
    >
      <g
        fill="none"
        stroke="#0c0c0c"
        strokeWidth="1.4"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        {/* ── far-left building ── */}
        <path d="M60 320 V232 H120 V320" />
        <path d="M80 232 V218 H104 V232" />
        <line x1="92" y1="218" x2="92" y2="192" />
        <WinGrid x={60} y={234} w={60} h={86} cols={4} rows={7} />

        {/* ── Benjamin Franklin Bridge ── */}
        <BridgeTower x={152} />
        <BridgeTower x={274} />
        <line x1="120" y1="268" x2="324" y2="268" />
        <line x1="120" y1="276" x2="324" y2="276" />
        <path d="M120 224 L161 168" />
        <path d="M161 168 Q222 268 283 168" />
        <path d="M283 168 L324 224" />
        <line x1="190" y1="206" x2="190" y2="268" strokeWidth="0.8" />
        <line x1="222" y1="222" x2="222" y2="268" strokeWidth="0.8" />
        <line x1="254" y1="206" x2="254" y2="268" strokeWidth="0.8" />

        {/* ── mid-rises (center-left) ── */}
        <path d="M330 320 V206 H388 V320" />
        <WinGrid x={330} y={208} w={58} h={112} cols={4} rows={9} />

        <path d="M396 320 V188 H452 V320" />
        <path d="M412 188 V176 H436 V188" />
        <WinGrid x={396} y={190} w={56} h={130} cols={4} rows={10} />

        <path d="M460 320 V168 H498 V320" />
        <WinGrid x={460} y={170} w={38} h={150} cols={3} rows={12} />

        <path d="M506 320 V198 H550 V320" />
        <WinGrid x={506} y={200} w={44} h={120} cols={3} rows={9} />

        {/* ── Liberty Place One (twin-tower spire) ── */}
        <path d="M562 320 V186 H620 V320" />
        <path d="M568 186 V168 H614 V186" />
        <path d="M568 168 L591 128 L614 168" />
        <line x1="591" y1="128" x2="591" y2="98" />
        <WinGrid x={562} y={188} w={58} h={132} cols={5} rows={11} />

        {/* ── Liberty Place Two ── */}
        <path d="M632 320 V202 H686 V320" />
        <path d="M638 202 V186 H680 V202" />
        <path d="M638 186 L659 150 L680 186" />
        <line x1="659" y1="150" x2="659" y2="126" />
        <WinGrid x={632} y={204} w={54} h={116} cols={5} rows={9} />

        {/* ── Comcast Center ── */}
        <path d="M700 320 V120 H774 V320" />
        <path d="M714 120 V106 H760 V120" />
        <WinGrid x={700} y={122} w={74} h={198} cols={6} rows={16} />

        {/* ── Comcast Technology Center (tallest) ── */}
        <path d="M788 320 V110 H854 V320" />
        <path d="M802 110 V96 H840 V110" />
        <line x1="821" y1="96" x2="821" y2="62" />
        <WinGrid x={788} y={112} w={66} h={208} cols={5} rows={17} />

        {/* ── City Hall (masonry base + clock tower + statue) ── */}
        <path d="M878 320 V232 H1006 V320" />
        <line x1="878" y1="246" x2="1006" y2="246" />
        <path d="M928 232 V166 H960 V232" />
        <path d="M932 166 V152 H956 V166" />
        <line x1="944" y1="152" x2="944" y2="128" />
        <path d="M941 128 L944 120 L947 128" />
        <WinGrid x={884} y={252} w={116} h={68} cols={9} rows={4} />
        <WinGrid x={932} y={172} w={24} h={56} cols={2} rows={5} />

        {/* ── BNY Mellon Center (obelisk top) ── */}
        <path d="M1020 320 V168 H1084 V320" />
        <path d="M1020 168 L1052 132 L1084 168" />
        <line x1="1052" y1="132" x2="1052" y2="112" />
        <WinGrid x={1020} y={170} w={64} h={150} cols={5} rows={12} />

        {/* ── eastern mid-rises ── */}
        <path d="M1102 320 V214 H1160 V320" />
        <WinGrid x={1102} y={216} w={58} h={70} cols={4} rows={6} />
        <ArchRow x={1108} y={314} count={3} w={46} h={22} />

        <path d="M1168 320 V196 H1218 V320" />
        <path d="M1182 196 V184 H1204 V196" />
        <WinGrid x={1168} y={198} w={50} h={122} cols={4} rows={10} />

        <path d="M1226 320 V216 H1292 V320" />
        <path d="M1226 216 L1259 190 L1292 216" />
        <WinGrid x={1226} y={218} w={66} h={102} cols={5} rows={8} />

        <path d="M1300 320 V242 H1348 V320" />
        <WinGrid x={1300} y={244} w={48} h={76} cols={3} rows={6} />

        {/* ── ground line ── */}
        <line x1="40" y1="320" x2="1360" y2="320" strokeWidth="1.8" />
      </g>
    </svg>
  )
}

function BridgeTower({ x }) {
  const w = 18
  return (
    <g>
      <path d={`M${x} 268 V168 H${x + w} V268`} />
      <line x1={x} y1="192" x2={x + w} y2="208" strokeWidth="0.8" />
      <line x1={x + w} y1="192" x2={x} y2="208" strokeWidth="0.8" />
      <line x1={x} y1="220" x2={x + w} y2="236" strokeWidth="0.8" />
      <line x1={x + w} y1="220" x2={x} y2="236" strokeWidth="0.8" />
      <line x1={x} y1="184" x2={x + w} y2="184" strokeWidth="0.8" />
    </g>
  )
}

function WinGrid({ x, y, w, h, cols, rows }) {
  const lines = []
  for (let c = 1; c < cols; c++) {
    const cx = x + (w * c) / cols
    lines.push(<line key={`v${c}`} x1={cx} y1={y} x2={cx} y2={y + h} />)
  }
  for (let r = 1; r < rows; r++) {
    const cy = y + (h * r) / rows
    lines.push(<line key={`h${r}`} x1={x} y1={cy} x2={x + w} y2={cy} />)
  }
  return (
    <g strokeWidth="0.7" opacity="0.5">
      {lines}
    </g>
  )
}

function ArchRow({ x, y, count, w, h }) {
  const aw = w / count
  const r = aw / 2 - 2
  const arches = []
  for (let i = 0; i < count; i++) {
    const ax = x + i * aw + 2
    arches.push(
      <path
        key={i}
        d={`M${ax} ${y} V${y - h + r} a${r} ${r} 0 0 1 ${r * 2} 0 V${y}`}
        strokeWidth="0.8"
      />,
    )
  }
  return <g opacity="0.65">{arches}</g>
}
