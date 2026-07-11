import { motion, useReducedMotion } from 'framer-motion'

const COLORS = ['#e879f9', '#22d3ee', '#4ade80', '#facc15', '#fb7185']

export default function Confetti({ accuracyPercent }) {
  const prefersReducedMotion = useReducedMotion()
  if (prefersReducedMotion) return null

  const pieceCount = Math.max(6, Math.round(accuracyPercent * 0.4))
  const pieces = Array.from({ length: pieceCount }, (_, index) => ({
    id: index,
    left: Math.random() * 100,
    delay: Math.random() * 0.5,
    duration: 1.8 + Math.random() * 1.2,
    color: COLORS[index % COLORS.length],
    rotate: Math.random() * 360,
  }))

  return (
    <div className="pointer-events-none fixed inset-0 z-40 overflow-hidden" aria-hidden="true">
      {pieces.map((piece) => (
        <motion.span
          key={piece.id}
          initial={{ y: -20, x: `${piece.left}vw`, opacity: 1, rotate: 0 }}
          animate={{ y: '110vh', rotate: piece.rotate }}
          transition={{ duration: piece.duration, delay: piece.delay, ease: 'easeIn' }}
          className="absolute top-0 h-3 w-2 rounded-sm"
          style={{ backgroundColor: piece.color }}
        />
      ))}
    </div>
  )
}
