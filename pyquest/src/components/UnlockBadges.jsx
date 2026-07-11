const badges = [
  { icon: '🐍', title: 'Master Python basics', subtitle: 'variables, print, data types' },
  { icon: '🔁', title: 'Command loops & logic', subtitle: 'for, while, if/else' },
  { icon: '🧩', title: 'Crack functions & lists', subtitle: 'functions, parameters, lists' },
  { icon: '⚡', title: 'Level up to intermediate tricks', subtitle: 'dictionaries, slicing & more' },
]

export default function UnlockBadges() {
  return (
    <div className="grid w-full max-w-2xl grid-cols-1 gap-3 sm:grid-cols-2">
      {badges.map((badge) => (
        <div
          key={badge.title}
          className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-left"
        >
          <span className="text-2xl" aria-hidden="true">
            {badge.icon}
          </span>
          <div>
            <p className="text-sm font-semibold text-white">{badge.title}</p>
            <p className="text-xs text-slate-400">{badge.subtitle}</p>
          </div>
        </div>
      ))}
    </div>
  )
}
