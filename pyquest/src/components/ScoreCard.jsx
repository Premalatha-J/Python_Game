export default function ScoreCard({ correctCount, wrongCount, score, rank }) {
  return (
    <div className="flex flex-col gap-2 rounded-2xl border border-white/10 bg-white/5 p-5">
      <p className="text-sm font-semibold uppercase tracking-wide text-slate-400">Score</p>
      <p className="text-2xl font-bold text-white">
        {correctCount} Correct / {wrongCount} Wrong
      </p>
      <p className="text-lg font-semibold text-fuchsia-300">
        <span aria-hidden="true">⭐</span> {score} XP
      </p>
      <p className="text-sm text-slate-400">{rank}</p>
    </div>
  )
}
