import { motion } from 'framer-motion'

const RADIUS = 40
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

export default function AccuracyCard({ accuracyPercent }) {
  const offset = CIRCUMFERENCE * (1 - accuracyPercent / 100)

  return (
    <div className="flex flex-col items-center gap-2 rounded-2xl border border-white/10 bg-white/5 p-5">
      <p className="self-start text-sm font-semibold uppercase tracking-wide text-slate-400">
        Accuracy
      </p>
      <div className="relative flex h-[100px] w-[100px] items-center justify-center">
        <svg width="100" height="100" viewBox="0 0 100 100" className="-rotate-90">
          <circle cx="50" cy="50" r={RADIUS} stroke="rgba(255,255,255,0.1)" strokeWidth="10" fill="none" />
          <motion.circle
            cx="50"
            cy="50"
            r={RADIUS}
            stroke="#e879f9"
            strokeWidth="10"
            fill="none"
            strokeLinecap="round"
            strokeDasharray={CIRCUMFERENCE}
            initial={{ strokeDashoffset: CIRCUMFERENCE }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          />
        </svg>
        <p className="absolute text-xl font-bold text-white">{accuracyPercent}%</p>
      </div>
    </div>
  )
}
