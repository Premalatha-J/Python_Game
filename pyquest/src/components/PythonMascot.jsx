import { motion, useReducedMotion } from 'framer-motion'

export default function PythonMascot({ isCorrect, message, explanation }) {
  const prefersReducedMotion = useReducedMotion()

  return (
    <motion.div
      initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 12, scale: prefersReducedMotion ? 1 : 0.8 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ type: 'spring', stiffness: 260, damping: 18 }}
      className="flex w-full max-w-md items-start gap-3"
    >
      <motion.div
        animate={
          prefersReducedMotion
            ? {}
            : isCorrect
              ? { rotate: [0, -12, 12, -8, 0], y: [0, -6, 0] }
              : { rotate: [0, -6, 6, 0] }
        }
        transition={{ duration: 0.7 }}
        className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-full text-3xl ${
          isCorrect ? 'bg-emerald-500/20' : 'bg-rose-500/20'
        }`}
        aria-hidden="true"
      >
        🐍
      </motion.div>
      <div
        className={`relative rounded-2xl border px-4 py-3 text-left ${
          isCorrect ? 'border-emerald-400/40 bg-emerald-500/10' : 'border-rose-400/40 bg-rose-500/10'
        }`}
      >
        <p className={`font-semibold ${isCorrect ? 'text-emerald-200' : 'text-rose-200'}`}>
          {isCorrect ? '✅' : '❌'} {message}
        </p>
        {explanation && <p className="mt-1 text-sm text-slate-400">{explanation}</p>}
      </div>
    </motion.div>
  )
}
