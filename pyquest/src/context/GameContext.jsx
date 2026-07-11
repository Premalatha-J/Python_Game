import { createContext, useContext, useEffect, useState } from 'react'
import { getBestScore, getPlayerName, getScoreHistory, getSoundOn } from '../utils/storage'
import { setSoundMuted } from '../utils/soundManager'
import { pickNextBackground } from '../utils/background'

const initialState = {
  screen: 'home',
  playerName: '',
  soundOn: true,
  selectedCategory: null, // 'basic' | 'intermediate'
  selectedMode: null, // 'multiple_choice' | 'type'
  questionCount: 10,
  currentRound: null, // { questions, currentIndex, answers, startTime, endTime, score }
  lastBackground: null,
  bestScore: null,
  scoreHistory: [],
}

const GameContext = createContext(undefined)

export function GameProvider({ children }) {
  const [state, setState] = useState(initialState)

  useEffect(() => {
    const soundOn = getSoundOn()
    setState((prev) => ({
      ...prev,
      playerName: getPlayerName(),
      soundOn,
      bestScore: getBestScore(),
      scoreHistory: getScoreHistory(),
      lastBackground: pickNextBackground(null),
    }))
    setSoundMuted(!soundOn)
  }, [])

  useEffect(() => {
    setSoundMuted(!state.soundOn)
  }, [state.soundOn])

  function updateState(patch) {
    setState((prev) => ({ ...prev, ...patch }))
  }

  function navigate(screen) {
    updateState({ screen })
  }

  const value = { state, setState, updateState, navigate }

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>
}

export function useGame() {
  const ctx = useContext(GameContext)
  if (ctx === undefined) {
    throw new Error('useGame must be used within a GameProvider')
  }
  return ctx
}
