export default function TypeAnswer({ value, onChange, onSubmit, locked, isCorrect }) {
  function handleSubmit(event) {
    event.preventDefault()
    if (locked || value.trim().length === 0) return
    onSubmit()
  }

  const borderClass = !locked
    ? 'border-white/20 focus:border-fuchsia-400'
    : isCorrect
      ? 'border-emerald-400 bg-emerald-500/10 text-emerald-200'
      : 'border-rose-400 bg-rose-500/10 text-rose-200'

  return (
    <form onSubmit={handleSubmit} className="flex w-full max-w-md flex-col items-center gap-3">
      <input
        type="text"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        disabled={locked}
        aria-label="Your answer"
        placeholder="Type your answer..."
        className={`w-full rounded-full border bg-white/5 px-5 py-3 text-center text-lg text-white placeholder:text-slate-500 focus:outline-none ${borderClass}`}
      />
      <button
        type="submit"
        disabled={locked || value.trim().length === 0}
        className="rounded-full bg-fuchsia-500 px-8 py-2.5 font-bold hover:bg-fuchsia-400 disabled:cursor-not-allowed disabled:opacity-40"
      >
        Submit
      </button>
    </form>
  )
}
