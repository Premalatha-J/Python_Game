import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useGame } from '../context/GameContext'
import { setPlayerName as persistPlayerName } from '../utils/storage'
import { validateName } from '../utils/validateName'

export default function NameEntryScreen() {
  const { state, updateState, navigate } = useGame()
  const [mode, setMode] = useState(() => (state.playerName ? 'returning' : 'entering'))
  const [inputValue, setInputValue] = useState(state.playerName || '')
  const [error, setError] = useState(null)

  useEffect(() => {
    if (mode !== 'welcome') return
    const timer = setTimeout(() => navigate('categorySelect'), 1800)
    return () => clearTimeout(timer)
  }, [mode, navigate])

  function handleSubmit(event) {
    event.preventDefault()
    const result = validateName(inputValue)
    if (!result.valid) {
      setError(result.error)
      return
    }
    setError(null)
    persistPlayerName(result.trimmed)
    updateState({ playerName: result.trimmed })
    setMode('welcome')
  }

  function handleContinue() {
    navigate('categorySelect')
  }

  function handleChangeName() {
    setMode('entering')
  }

  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-6 px-6 text-white">
      {mode === 'returning' && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center gap-4 text-center"
        >
          <h2 className="text-3xl font-bold">Welcome back, {state.playerName}! 🚀</h2>
          <div className="flex gap-3">
            <motion.button
              type="button"
              onClick={handleContinue}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="rounded-full bg-fuchsia-500 px-6 py-2 font-semibold hover:bg-fuchsia-400"
            >
              Continue ▶
            </motion.button>
            <motion.button
              type="button"
              onClick={handleChangeName}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="rounded-full border border-white/20 px-6 py-2 font-semibold text-slate-200 hover:bg-white/10"
            >
              Change name
            </motion.button>
          </div>
        </motion.div>
      )}

      {mode === 'entering' && (
        <motion.form
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          onSubmit={handleSubmit}
          className="flex w-full max-w-sm flex-col items-center gap-4 text-center"
        >
          <h2 className="text-2xl font-bold">What should we call you, coder?</h2>
          <input
            type="text"
            value={inputValue}
            onChange={(event) => setInputValue(event.target.value)}
            placeholder="What should we call you, coder?"
            aria-label="Your name"
            maxLength={20}
            className="w-full rounded-full border border-white/20 bg-white/5 px-5 py-3 text-center text-lg text-white placeholder:text-slate-500 focus:border-fuchsia-400 focus:outline-none"
          />
          {error && <p className="text-sm text-rose-400">{error}</p>}
          <motion.button
            type="submit"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="rounded-full bg-fuchsia-500 px-8 py-3 font-bold hover:bg-fuchsia-400"
          >
            Let's go ▶
          </motion.button>
        </motion.form>
      )}

      {mode === 'welcome' && (
        <motion.h2
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center text-3xl font-bold"
        >
          Welcome, {state.playerName}! Ready to level up? 🚀
        </motion.h2>
      )}
    </div>
  )
}
