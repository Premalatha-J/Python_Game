import { formatTime } from '../utils/formatTime'

export default function TimeCard({ totalSeconds, avgSecondsPerQuestion }) {
  return (
    <div className="flex flex-col gap-2 rounded-2xl border border-white/10 bg-white/5 p-5">
      <p className="text-sm font-semibold uppercase tracking-wide text-slate-400">Time</p>
      <p className="text-2xl font-bold text-white">
        <span aria-hidden="true">⏱</span> {formatTime(totalSeconds)}
      </p>
      <p className="text-sm text-slate-400">
        Avg {formatTime(Math.round(avgSecondsPerQuestion))} / question
      </p>
    </div>
  )
}
