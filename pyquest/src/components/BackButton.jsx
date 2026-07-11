import { motion } from 'framer-motion'

export default function BackButton({ onClick }) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      aria-label="Go back"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="absolute left-4 top-4 rounded-full px-3 py-2 text-sm font-semibold text-slate-300 hover:bg-white/10 hover:text-white"
    >
      ← Back
    </motion.button>
  )
}
