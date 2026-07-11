import { GameProvider, useGame } from './context/GameContext'
import ScreenRouter from './ScreenRouter'
import MuteToggle from './components/MuteToggle'
import { getBackgroundById } from './data/backgrounds'

function AppShell() {
  const { state } = useGame()
  const background = getBackgroundById(state.lastBackground)

  return (
    <div className="relative min-h-svh transition-[background] duration-700" style={background.style}>
      <div className="absolute inset-0 bg-slate-950/75" aria-hidden="true" />
      <div className="relative z-10">
        <MuteToggle />
        <ScreenRouter />
      </div>
    </div>
  )
}

function App() {
  return (
    <GameProvider>
      <AppShell />
    </GameProvider>
  )
}

export default App
