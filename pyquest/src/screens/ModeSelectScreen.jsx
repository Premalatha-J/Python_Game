import { useGame } from '../context/GameContext'
import SelectableCard from '../components/SelectableCard'
import BackButton from '../components/BackButton'
import { CATEGORY_LABELS } from '../data/labels'

export default function ModeSelectScreen() {
  const { state, updateState, navigate } = useGame()

  function selectMode(mode) {
    updateState({ selectedMode: mode })
    navigate('questionCount')
  }

  return (
    <div className="relative flex min-h-svh flex-col items-center justify-center gap-6 px-6 text-white">
      <BackButton onClick={() => navigate('categorySelect')} />

      <p className="text-sm text-slate-400">{CATEGORY_LABELS[state.selectedCategory]} ›</p>
      <h2 className="text-2xl font-bold sm:text-3xl">Pick your game mode</h2>

      <div className="flex w-full max-w-3xl flex-col items-center gap-4 sm:flex-row sm:justify-center">
        <SelectableCard
          icon="🔘"
          title="Multiple Choice"
          subtitle="Pick the right answer from options."
          onClick={() => selectMode('multiple_choice')}
        />
        <SelectableCard
          icon="⌨️"
          title="Type the Answer"
          subtitle="Type your answer yourself."
          onClick={() => selectMode('type')}
        />
      </div>
    </div>
  )
}
