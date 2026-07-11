import { motion, useReducedMotion } from 'framer-motion'

const snippets = [
  { text: 'print("Hello!")', className: 'left-[6%] top-[18%]', delay: 0 },
  { text: 'for i in range(10):', className: 'right-[8%] top-[28%]', delay: 0.6 },
  { text: 'if score > 0:', className: 'left-[12%] bottom-[22%]', delay: 1.2 },
  { text: 'x, y = y, x', className: 'right-[14%] bottom-[16%]', delay: 1.8 },
]

export default function HeroCodeFloat() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {snippets.map((snippet) => (
        <motion.span
          key={snippet.text}
          className={`absolute font-mono text-xs text-fuchsia-300/40 sm:text-sm ${snippet.className}`}
          initial={{ opacity: 0, y: 10 }}
          animate={
            prefersReducedMotion
              ? { opacity: 1, y: 0 }
              : { opacity: [0, 1, 1, 0], y: [10, -10, -10, 10] }
          }
          transition={
            prefersReducedMotion
              ? { duration: 0.5 }
              : { duration: 6, delay: snippet.delay, repeat: Infinity, ease: 'easeInOut' }
          }
        >
          {snippet.text}
        </motion.span>
      ))}
    </div>
  )
}
