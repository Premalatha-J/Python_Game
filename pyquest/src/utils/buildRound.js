import { getQuestionBank } from './questionBank'
import { shuffle } from './shuffle'

function shuffleOptions(question) {
  if (question.mode !== 'multiple_choice') return question

  const correctOption = question.options[question.correctIndex]
  const shuffledOptions = shuffle(question.options)
  return {
    ...question,
    options: shuffledOptions,
    correctIndex: shuffledOptions.indexOf(correctOption),
  }
}

function byDifficultyAscending(a, b) {
  return (a.difficulty ?? 2) - (b.difficulty ?? 2)
}

export function buildRound({ category, mode, requestedCount, scaleDifficulty = true }) {
  const bank = getQuestionBank(category, mode)
  const shuffledBank = shuffle(bank)
  const count = Math.min(requestedCount, shuffledBank.length)
  let selected = shuffledBank.slice(0, count)

  if (scaleDifficulty) {
    selected = [...selected].sort(byDifficultyAscending)
  }

  const questions = selected.map(shuffleOptions)

  return {
    questions,
    bankSize: shuffledBank.length,
    capped: requestedCount > shuffledBank.length,
  }
}
