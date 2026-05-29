export default function LogoMark({ className = '' }) {
  return (
    <svg
      viewBox="0 0 24 30"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect x="3" y="15" width="3.5" height="13" />
      <rect x="17.5" y="15" width="3.5" height="13" />
      <rect x="6.5" y="9" width="3.5" height="19" />
      <rect x="14" y="9" width="3.5" height="19" />
      <path d="M10 28 V6 L12 2 L14 6 V28 Z" />
      <rect x="2" y="28" width="20" height="2" />
    </svg>
  )
}
