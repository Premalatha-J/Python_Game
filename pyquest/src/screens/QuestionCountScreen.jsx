import { useState } from 'react'
import { motion } from 'framer-motion'
import { useGame } from '../context/GameContext'
import BackButton from '../components/BackButton'
import Breadcrumb from '../components/Breadcrumb'
import { CATEGORY_LABELS, MODE_LABELS } from '../data/labels'
import { buildRound } from '../utils/buildRound'

const MIN_COUNT = 5
const MAX_COUNT = 50
const QUICK_PICKS = [10, 20, 30, 50]

export default function QuestionCountScreen() {
  const { state, updateState, navigate } = useGame()
  const [count, setCount] = useState(state.questionCount || 10)
  const [cappedNotice, setCappedNotice] = useState(null)

  function clamp(value) {
    return Math.min(MAX_COUNT, Math.max(MIN_COUNT, value))
  }

  function commitRound(requestedCount, result) {
    const currentRound = {
      questions: result.questions,
      order: result.questions.map((_, index) => index),
      currentIndex: 0,
      answers: [],
      startTime: Date.now(),
      endTime: null,
      score: 0,
      streak: 0,
    }

    updateState({ questionCount: requestedCount, currentRound })
    navigate('gameplay')
  }

  function handleStart() {
    const requestedCount = clamp(count)
    const result = buildRound({
      category: state.selectedCategory,
      mode: state.selectedMode,
      requestedCount,
    })

    if (result.capped) {
      setCappedNotice({
        message: `This quest has ${result.bankSize} questions — playing all of them!`,
        onContinue: () => commitRound(requestedCount, result),
      })
      return
    }

    commitRound(requestedCount, result)
  }

  return (
    <div className="relative flex min-h-svh flex-col items-center justify-center gap-6 px-6 text-white">
      <BackButton onClick={() => navigate('modeSelect')} />

      <Breadcrumb
        items={[CATEGORY_LABELS[state.selectedCategory], MODE_LABELS[state.selectedMode]]}
      />
      <h2 className="text-2xl font-bold sm:text-3xl">How many questions?</h2>

      <div className="flex w-full max-w-sm flex-col items-center gap-4">
        <p className="text-4xl font-extrabold text-fuchsia-400">{count}</p>

        <input
          type="range"
          min={MIN_COUNT}
          max={MAX_COUNT}
          value={count}
          onChange={(event) => setCount(clamp(Number(event.target.value)))}
          aria-label="Number of questions"
          className="w-full accent-fuchsia-500"
        />

        <div className="flex gap-2">
          {QUICK_PICKS.map((pick) => (
            <motion.button
              key={pick}
              type="button"
              onClick={() => setCount(pick)}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
              className={`rounded-full px-4 py-1.5 text-sm font-semibold ${
                count === pick
                  ? 'bg-fuchsia-500 text-white'
                  : 'border border-white/20 text-slate-300 hover:bg-white/10'
              }`}
            >
              {pick}
            </motion.button>
          ))}
        </div>
      </div>

      {cappedNotice ? (
        <div className="flex flex-col items-center gap-3 text-center">
          <p className="max-w-xs text-sm text-amber-300">{cappedNotice.message}</p>
          <motion.button
            type="button"
            onClick={cappedNotice.onContinue}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="rounded-full bg-fuchsia-500 px-8 py-3 text-lg font-bold hover:bg-fuchsia-400"
          >
            Continue ▶
          </motion.button>
        </div>
      ) : (
        <motion.button
          type="button"
          onClick={handleStart}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="rounded-full bg-fuchsia-500 px-8 py-3 text-lg font-bold hover:bg-fuchsia-400"
        >
          Start Game ▶
        </motion.button>
      )}
    </div>
  )
}
