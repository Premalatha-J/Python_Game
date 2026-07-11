import { useGame } from '../context/GameContext'
import SelectableCard from '../components/SelectableCard'
import BackButton from '../components/BackButton'

export default function CategorySelectScreen() {
  const { updateState, navigate } = useGame()

  function selectCategory(category) {
    updateState({ selectedCategory: category })
    navigate('modeSelect')
  }

  return (
    <div className="relative flex min-h-svh flex-col items-center justify-center gap-6 px-6 text-white">
      <BackButton onClick={() => navigate('nameEntry')} />

      <h2 className="text-2xl font-bold sm:text-3xl">Choose your quest</h2>

      <div className="flex w-full max-w-3xl flex-col items-center gap-4 sm:flex-row sm:justify-center">
        <SelectableCard
          icon="🐍"
          title="Basic Python"
          subtitle="Variables, printing, data types, simple logic."
          badge="Beginner"
          onClick={() => selectCategory('basic')}
        />
        <SelectableCard
          icon="⚡"
          title="Intermediate Python"
          subtitle="Loops, functions, lists, dictionaries, and more."
          badge="Intermediate"
          onClick={() => selectCategory('intermediate')}
        />
      </div>
    </div>
  )
}
