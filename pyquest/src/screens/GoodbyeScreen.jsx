import { motion } from 'framer-motion'
import { useGame } from '../context/GameContext'
import { CATEGORY_LABELS, MODE_LABELS } from '../data/labels'

function formatHistoryDate(timestamp) {
  return new Date(timestamp).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })
}

export default function GoodbyeScreen() {
  const { state, updateState } = useGame()

  function handleBackToHome() {
    updateState({
      screen: 'home',
      selectedCategory: null,
      selectedMode: null,
      questionCount: 10,
      currentRound: null,
    })
  }

  const hasLastRun = Boolean(state.currentRound)
  const hasBestScore = state.bestScore !== null

  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-6 px-6 text-center text-white">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-center gap-4"
      >
        <h2 className="text-3xl font-bold sm:text-4xl">
          See you soon, {state.playerName}! Keep coding 👋🐍
        </h2>

        {(hasLastRun || hasBestScore) && (
          <div className="flex flex-col items-center gap-1 text-slate-300">
            {hasLastRun && (
              <p>
                Last run: <span aria-hidden="true">⭐</span> {state.currentRound.score} XP
              </p>
            )}
            {hasBestScore && (
              <p>
                Best score: <span aria-hidden="true">⭐</span> {state.bestScore} XP
              </p>
            )}
          </div>
        )}

        {state.scoreHistory.length > 0 && (
          <div className="mt-2 flex w-full max-w-sm flex-col gap-2 rounded-2xl border border-white/10 bg-white/5 p-4 text-left">
            <p className="text-sm font-semibold uppercase tracking-wide text-slate-400">
              Recent Rounds
            </p>
            {state.scoreHistory.slice(0, 5).map((entry, index) => (
              <div
                key={entry.timestamp ?? index}
                className="flex items-center justify-between text-sm text-slate-300"
              >
                <span>
                  {CATEGORY_LABELS[entry.category] || 'Unknown'} · {MODE_LABELS[entry.mode] || 'Unknown'}
                </span>
                <span className="text-fuchsia-300">
                  {entry.score} XP ({entry.accuracyPercent}%)
                </span>
                <span className="text-slate-500">{formatHistoryDate(entry.timestamp)}</span>
              </div>
            ))}
          </div>
        )}

        <motion.button
          type="button"
          onClick={handleBackToHome}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="rounded-full bg-fuchsia-500 px-8 py-3 text-lg font-bold hover:bg-fuchsia-400"
        >
          Back to Home
        </motion.button>
      </motion.div>
    </div>
  )
}
