import { getTopicLabel } from '../data/topicLabels'

export default function FocusAreaCard({ focusTopics }) {
  const isFlawless = focusTopics.length === 0

  return (
    <div className="flex flex-col gap-2 rounded-2xl border border-white/10 bg-white/5 p-5">
      <p className="text-sm font-semibold uppercase tracking-wide text-slate-400">Focus Area</p>
      {isFlawless ? (
        <p className="text-lg font-semibold text-emerald-300">Flawless run! Try Intermediate next 😎</p>
      ) : (
        <p className="text-lg font-semibold text-white">
          Practice more: {focusTopics.map(getTopicLabel).join(' and ')}
        </p>
      )}
    </div>
  )
}
