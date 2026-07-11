export default function MultipleChoiceAnswer({
  options,
  correctIndex,
  selectedIndex,
  locked,
  onSelect,
  eliminatedIndex,
}) {
  function optionClasses(index) {
    if (!locked) {
      if (index === eliminatedIndex) {
        return 'border-white/5 text-slate-600 line-through'
      }
      return 'border-white/20 text-white hover:border-fuchsia-400/50 hover:bg-white/10'
    }
    if (index === correctIndex) {
      return 'border-emerald-400 bg-emerald-500/20 text-emerald-200'
    }
    if (index === selectedIndex) {
      return 'border-rose-400 bg-rose-500/20 text-rose-200'
    }
    return 'border-white/10 text-slate-500'
  }

  return (
    <div className="flex w-full max-w-xl flex-col gap-3">
      {options.map((option, index) => (
        <button
          key={option}
          type="button"
          disabled={locked || index === eliminatedIndex}
          onClick={() => onSelect(index)}
          className={`rounded-xl border px-5 py-3 text-left font-medium transition disabled:cursor-not-allowed ${optionClasses(index)}`}
        >
          {option}
        </button>
      ))}
    </div>
  )
}
