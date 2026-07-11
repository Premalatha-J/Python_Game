import { motion } from 'framer-motion'

export default function SelectableCard({ icon, title, subtitle, badge, onClick }) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      className="flex w-full max-w-sm flex-col items-start gap-2 rounded-2xl border border-white/10 bg-white/5 p-6 text-left hover:border-fuchsia-400/50 hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-400"
    >
      <div className="flex w-full items-center justify-between">
        <span className="text-3xl" aria-hidden="true">
          {icon}
        </span>
        {badge && (
          <span className="rounded-full bg-fuchsia-500/20 px-3 py-1 text-xs font-semibold text-fuchsia-300">
            {badge}
          </span>
        )}
      </div>
      <h3 className="text-xl font-bold text-white">{title}</h3>
      <p className="text-sm text-slate-400">{subtitle}</p>
    </motion.button>
  )
}
