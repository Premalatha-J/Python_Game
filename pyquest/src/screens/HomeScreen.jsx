import { motion } from 'framer-motion'
import { useGame } from '../context/GameContext'
import HeroCodeFloat from '../components/HeroCodeFloat'
import PythonHeroBackground from '../components/PythonHeroBackground'
import UnlockBadges from '../components/UnlockBadges'
import DidYouKnow from '../components/DidYouKnow'
import { buildDailyChallenge, getTodayDateString } from '../utils/dailyChallenge'
import { getDailyChallengeRecord } from '../utils/storage'

export default function HomeScreen() {
  const { state, updateState, navigate } = useGame()

  function handleStart() {
    navigate('nameEntry')
  }

  function handleDailyChallenge() {
    const currentRound = buildDailyChallenge()
    updateState({
      selectedCategory: 'daily',
      selectedMode: 'mixed',
      questionCount: currentRound.questions.length,
      currentRound,
      screen: 'gameplay',
    })
  }

  const dailyRecord = getDailyChallengeRecord()
  const today = getTodayDateString()
  const completedToday = dailyRecord && dailyRecord.date === today

  return (
    <div className="relative flex min-h-svh flex-col items-center justify-center gap-8 overflow-hidden px-6 py-12 text-white">
      <PythonHeroBackground />
      <div className="absolute inset-0 bg-slate-950/55" aria-hidden="true" />
      <HeroCodeFloat />

      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 flex flex-col items-center gap-2 text-center"
      >
        <p className="text-lg font-semibold text-slate-200 sm:text-xl">Welcome to</p>
        <h1 className="bg-gradient-to-r from-fuchsia-400 via-purple-400 to-cyan-400 bg-clip-text text-5xl font-extrabold text-transparent drop-shadow-[0_2px_12px_rgba(0,0,0,0.6)] sm:text-6xl">
          Pythonic Quest
        </h1>
        <p className="text-lg text-slate-300 sm:text-xl">
          Level up your Python — one quest at a time.
        </p>
      </motion.div>

      <div className="relative z-10">
        <UnlockBadges />
      </div>

      <motion.button
        type="button"
        onClick={handleStart}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.97 }}
        className="relative z-10 rounded-full bg-fuchsia-500 px-8 py-3 text-lg font-bold text-white shadow-lg shadow-fuchsia-500/30 hover:bg-fuchsia-400"
      >
        Start Your Quest ▶
      </motion.button>

      {state.playerName && (
        <motion.button
          type="button"
          onClick={handleDailyChallenge}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          className="relative z-10 rounded-full border border-amber-400/40 px-6 py-2 text-sm font-semibold text-amber-300 hover:bg-amber-400/10"
        >
          <span aria-hidden="true">🗓️</span>{' '}
          {completedToday ? `Daily Challenge — Replay (Best: ${dailyRecord.score} XP)` : "Today's Daily Challenge"}
        </motion.button>
      )}

      <div className="relative z-10">
        <DidYouKnow />
      </div>

      <p className="relative z-10 max-w-md text-center text-xs text-slate-500">
        We don't save anything about you online — your name stays on this device.
      </p>
    </div>
  )
}
