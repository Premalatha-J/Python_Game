import { motion } from 'framer-motion'
import { useGame } from '../context/GameContext'
import { setSoundOn } from '../utils/storage'

export default function MuteToggle() {
  const { state, updateState } = useGame()

  function toggle() {
    const next = !state.soundOn
    if (!next) window.speechSynthesis?.cancel()
    setSoundOn(next)
    updateState({ soundOn: next })
  }

  return (
    <motion.button
      type="button"
      onClick={toggle}
      aria-label={state.soundOn ? 'Mute sounds' : 'Unmute sounds'}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.92 }}
      className="fixed right-4 top-4 z-50 rounded-full border border-white/20 bg-slate-900/80 px-3 py-2 text-lg text-white hover:bg-white/10"
    >
      <span aria-hidden="true">{state.soundOn ? '🔊' : '🔇'}</span>
    </motion.button>
  )
}
