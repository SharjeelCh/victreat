export default function Sprig({ className = '', rotate = 0, mirrored = false }) {
  const transform = `${mirrored ? 'scaleX(-1) ' : ''}rotate(${rotate}deg)`

  return (
    <svg
      className={className}
      viewBox="0 0 160 160"
      style={{ transform }}
      aria-hidden="true"
    >
      <g fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
        <path d="M24 148 C 46 118 52 86 62 54 C 68 34 82 20 106 12" />
        <path d="M46 96 C 66 92 76 76 78 56" />
        <path d="M66 46 C 82 42 92 28 96 14" />
      </g>
      <g fill="currentColor">
        <path d="M38 116 C 56 114 66 100 68 82 C 52 86 42 98 38 116 Z" fillOpacity="0.55" />
        <path d="M56 68 C 74 66 84 52 86 36 C 72 40 60 52 56 68 Z" fillOpacity="0.55" />
        <path d="M30 134 C 44 132 52 120 54 104 C 42 108 32 120 30 134 Z" fillOpacity="0.45" />
        <path d="M88 28 C 102 26 112 14 114 2 C 100 6 92 16 88 28 Z" fillOpacity="0.55" />
      </g>
      <g fill="currentColor" fillOpacity="0.7">
        <circle cx="78" cy="72" r="2.4" />
        <circle cx="50" cy="90" r="2.2" />
        <circle cx="34" cy="122" r="2" />
      </g>
    </svg>
  )
}