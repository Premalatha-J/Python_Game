export default function PythonHeroBackground() {
  return (
    <svg
      className="absolute inset-0 h-full w-full opacity-45"
      viewBox="0 0 600 800"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="pyGlow" cx="50%" cy="30%" r="65%">
          <stop offset="0%" stopColor="#22c55e" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#22c55e" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="pyHead" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#4ade80" />
          <stop offset="60%" stopColor="#16a34a" />
          <stop offset="100%" stopColor="#14532d" />
        </linearGradient>
        <linearGradient id="pyJaw" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#166534" />
          <stop offset="100%" stopColor="#052e16" />
        </linearGradient>
        <radialGradient id="pyMouth" cx="50%" cy="20%" r="80%">
          <stop offset="0%" stopColor="#991b1b" />
          <stop offset="100%" stopColor="#450a0a" />
        </radialGradient>
      </defs>

      <rect x="0" y="0" width="600" height="800" fill="url(#pyGlow)" />

      {/* mouth interior, sits between the upper head and lower jaw */}
      <ellipse cx="300" cy="560" rx="150" ry="210" fill="url(#pyMouth)" />

      {/* forked tongue */}
      <path
        d="M300 700 C 300 740, 290 760, 275 800 M300 700 C 300 740, 310 760, 325 800"
        stroke="#f43f5e"
        strokeWidth="10"
        strokeLinecap="round"
        fill="none"
        opacity="0.85"
      />

      {/* upper head / jaw */}
      <ellipse cx="300" cy="240" rx="275" ry="235" fill="url(#pyHead)" />

      {/* fangs */}
      <path d="M205 430 L245 430 L224 600 Z" fill="#fefce8" opacity="0.95" />
      <path d="M355 430 L395 430 L376 600 Z" fill="#fefce8" opacity="0.95" />

      {/* lower jaw, drops off the bottom of frame */}
      <ellipse cx="300" cy="840" rx="230" ry="180" fill="url(#pyJaw)" />

      {/* head highlight */}
      <ellipse cx="230" cy="130" rx="130" ry="70" fill="#86efac" opacity="0.25" />

      {/* nostrils */}
      <ellipse cx="262" cy="40" rx="8" ry="13" fill="#052e16" />
      <ellipse cx="338" cy="40" rx="8" ry="13" fill="#052e16" />

      {/* eyes */}
      <g>
        <ellipse cx="175" cy="130" rx="28" ry="38" fill="#facc15" />
        <ellipse cx="175" cy="135" rx="7" ry="28" fill="#0f172a" />
      </g>
      <g>
        <ellipse cx="425" cy="130" rx="28" ry="38" fill="#facc15" />
        <ellipse cx="425" cy="135" rx="7" ry="28" fill="#0f172a" />
      </g>

      {/* simple scale accents */}
      {Array.from({ length: 6 }, (_, row) =>
        Array.from({ length: 5 }, (_, col) => {
          const cx = 150 + col * 75 + (row % 2 === 0 ? 0 : 37)
          const cy = 300 + row * 40
          return (
            <path
              key={`${row}-${col}`}
              d={`M${cx - 22} ${cy} A22 16 0 0 1 ${cx + 22} ${cy}`}
              stroke="#052e16"
              strokeWidth="2"
              fill="none"
              opacity="0.2"
            />
          )
        }),
      )}
    </svg>
  )
}
