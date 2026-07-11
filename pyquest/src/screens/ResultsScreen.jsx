import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { useGame } from '../context/GameContext'
import ScoreCard from '../components/ScoreCard'
import TimeCard from '../components/TimeCard'
import AccuracyCard from '../components/AccuracyCard'
import FocusAreaCard from '../components/FocusAreaCard'
import Confetti from '../components/Confetti'
import { computeStats, computeFocusAreas, getRank } from '../utils/results'
import { setBestScore, addScoreToHistory, setDailyChallengeRecord } from '../utils/storage'
import { pickNextBackground } from '../utils/background'
import { getTodayDateString } from '../utils/dailyChallenge'

export default function ResultsScreen() {
  const { state, updateState } = useGame()
  const { currentRound } = state
  const stats = computeStats(currentRound)
  const focusTopics = computeFocusAreas(currentRound.answers)
  const rank = getRank(stats.accuracyPercent)

  useEffect(() => {
    if (state.bestScore === null || stats.score > state.bestScore) {
      setBestScore(stats.score)
      updateState({ bestScore: stats.score })
    }
    const history = addScoreToHistory({
      score: stats.score,
      accuracyPercent: stats.accuracyPercent,
      category: state.selectedCategory,
      mode: state.selectedMode,
      timestamp: Date.now(),
    })
    updateState({ scoreHistory: history })

    if (state.selectedCategory === 'daily') {
      setDailyChallengeRecord({
        date: getTodayDateString(),
        score: stats.score,
        accuracyPercent: stats.accuracyPercent,
      })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  function handlePlayAgain() {
    updateState({
      screen: 'categorySelect',
      lastBackground: pickNextBackground(state.lastBackground),
    })
  }

  function handleChangeMode() {
    updateState({ screen: state.selectedCategory === 'daily' ? 'categorySelect' : 'modeSelect' })
  }

  function handleExit() {
    updateState({ screen: 'goodbye' })
  }

  return (
    <div className="relative flex min-h-svh flex-col items-center gap-8 px-6 py-12 text-white">
      {stats.accuracyPercent >= 50 && <Confetti accuracyPercent={stats.accuracyPercent} />}

      <h2 className="text-3xl font-bold sm:text-4xl">Round Complete! 🎉</h2>

      <div className="grid w-full max-w-2xl grid-cols-1 gap-4 sm:grid-cols-2">
        <ScoreCard
          correctCount={stats.correctCount}
          wrongCount={stats.wrongCount}
          score={stats.score}
          rank={rank}
        />
        <TimeCard totalSeconds={stats.totalSeconds} avgSecondsPerQuestion={stats.avgSecondsPerQuestion} />
        <AccuracyCard accuracyPercent={stats.accuracyPercent} />
        <FocusAreaCard focusTopics={focusTopics} />
      </div>

      <div className="flex flex-wrap justify-center gap-3">
        <motion.button
          type="button"
          onClick={handlePlayAgain}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="rounded-full bg-fuchsia-500 px-8 py-3 text-lg font-bold hover:bg-fuchsia-400"
        >
          Play Again ▶
        </motion.button>
        <motion.button
          type="button"
          onClick={handleChangeMode}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="rounded-full border border-white/20 px-6 py-3 font-semibold text-slate-200 hover:bg-white/10"
        >
          Change Mode
        </motion.button>
        <motion.button
          type="button"
          onClick={handleExit}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="rounded-full border border-white/20 px-6 py-3 font-semibold text-slate-200 hover:bg-white/10"
        >
          Exit
        </motion.button>
      </div>
    </div>
  )
}
