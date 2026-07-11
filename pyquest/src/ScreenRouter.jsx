import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useGame } from './context/GameContext'
import HomeScreen from './screens/HomeScreen'
import NameEntryScreen from './screens/NameEntryScreen'
import CategorySelectScreen from './screens/CategorySelectScreen'
import ModeSelectScreen from './screens/ModeSelectScreen'
import QuestionCountScreen from './screens/QuestionCountScreen'
import GameplayScreen from './screens/GameplayScreen'
import ResultsScreen from './screens/ResultsScreen'
import GoodbyeScreen from './screens/GoodbyeScreen'

const screens = {
  home: HomeScreen,
  nameEntry: NameEntryScreen,
  categorySelect: CategorySelectScreen,
  modeSelect: ModeSelectScreen,
  questionCount: QuestionCountScreen,
  gameplay: GameplayScreen,
  results: ResultsScreen,
  goodbye: GoodbyeScreen,
}

function ComingSoonScreen({ screen }) {
  const { navigate } = useGame()
  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-4 text-white">
      <p className="text-slate-300">Screen "{screen}" isn't built yet.</p>
      <button
        type="button"
        onClick={() => navigate('home')}
        className="rounded-full bg-fuchsia-500 px-6 py-2 font-semibold hover:bg-fuchsia-400"
      >
        Back to Home
      </button>
    </div>
  )
}

export default function ScreenRouter() {
  const { state } = useGame()
  const prefersReducedMotion = useReducedMotion()
  const Screen = screens[state.screen]

  const variants = prefersReducedMotion
    ? { initial: { opacity: 1 }, animate: { opacity: 1 }, exit: { opacity: 1 } }
    : { initial: { opacity: 0, y: 12 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: -12 } }

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={state.screen}
        initial={variants.initial}
        animate={variants.animate}
        exit={variants.exit}
        transition={{ duration: prefersReducedMotion ? 0 : 0.25 }}
      >
        {Screen ? <Screen /> : <ComingSoonScreen screen={state.screen} />}
      </motion.div>
    </AnimatePresence>
  )
}
