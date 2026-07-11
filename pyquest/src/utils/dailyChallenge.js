import basicMultipleChoice from '../data/basic-multiple_choice.json'
import basicType from '../data/basic-type.json'
import intermediateMultipleChoice from '../data/intermediate-multiple_choice.json'
import intermediateType from '../data/intermediate-type.json'
import { createSeededRandom, seededShuffle } from './seededRandom'

const DAILY_CHALLENGE_SIZE = 10

const ALL_QUESTIONS = [
  ...basicMultipleChoice,
  ...basicType,
  ...intermediateMultipleChoice,
  ...intermediateType,
]

export function getTodayDateString() {
  return new Date().toISOString().slice(0, 10)
}

function shuffleOptionsSeeded(question, random) {
  if (question.mode !== 'multiple_choice') return question

  const correctOption = question.options[question.correctIndex]
  const shuffledOptions = seededShuffle(question.options, random)
  return {
    ...question,
    options: shuffledOptions,
    correctIndex: shuffledOptions.indexOf(correctOption),
  }
}

export function buildDailyChallenge(dateString = getTodayDateString()) {
  const random = createSeededRandom(`pyquest-daily-${dateString}`)
  const shuffled = seededShuffle(ALL_QUESTIONS, random)
  const selected = shuffled.slice(0, DAILY_CHALLENGE_SIZE)
  const questions = selected.map((q) => shuffleOptionsSeeded(q, random))

  return {
    questions,
    order: questions.map((_, index) => index),
    currentIndex: 0,
    answers: [],
    startTime: Date.now(),
    endTime: null,
    score: 0,
    streak: 0,
  }
}
