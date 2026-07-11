import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useAnimation, useReducedMotion } from 'framer-motion'
import { useGame } from '../context/GameContext'
import QuestionCard from '../components/QuestionCard'
import MultipleChoiceAnswer from '../components/MultipleChoiceAnswer'
import TypeAnswer from '../components/TypeAnswer'
import PythonMascot from '../components/PythonMascot'
import { isMultipleChoiceCorrect, isTypedAnswerCorrect } from '../utils/grading'
import { formatTime } from '../utils/formatTime'
import { playSound } from '../utils/soundManager'
import { speak } from '../utils/speech'
import { CORRECT_FEEDBACK, WRONG_FEEDBACK, pickRandom } from '../data/feedbackCopy'
import { getStreakBonus } from '../utils/streaks'

const XP_PER_CORRECT = 10

export default function GameplayScreen() {
  const { state, updateState, navigate } = useGame()
  const { currentRound } = state

  const [selectedIndex, setSelectedIndex] = useState(null)
  const [typedValue, setTypedValue] = useState('')
  const [locked, setLocked] = useState(false)
  const [isCorrect, setIsCorrect] = useState(null)
  const [feedbackCopy, setFeedbackCopy] = useState('')
  const [elapsedSeconds, setElapsedSeconds] = useState(0)
  const [lastAwardedXp, setLastAwardedXp] = useState(XP_PER_CORRECT)
  const [streakBonus, setStreakBonus] = useState(0)
  const [eliminatedIndex, setEliminatedIndex] = useState(null)
  const [typeHint, setTypeHint] = useState(null)
  const shakeControls = useAnimation()
  const prefersReducedMotion = useReducedMotion()

  const questions = currentRound?.questions ?? []
  const order = currentRound?.order ?? []
  const answers = currentRound?.answers ?? []
  const currentIndex = currentRound?.currentIndex ?? 0
  const question = questions[order[currentIndex]] ?? null

  useEffect(() => {
    playSound('start')
  }, [])

  useEffect(() => {
    if (!currentRound) return undefined
    const id = setInterval(() => {
      setElapsedSeconds(Math.floor((Date.now() - currentRound.startTime) / 1000))
    }, 1000)
    return () => clearInterval(id)
  }, [currentRound])

  useEffect(() => {
    if (locked && isCorrect === false && !prefersReducedMotion) {
      shakeControls.start({ x: [0, -8, 8, -8, 8, 0], transition: { duration: 0.4 } })
    }
  }, [locked, isCorrect, shakeControls, prefersReducedMotion])

  useEffect(() => {
    if (!question) return
    const existing = answers.find((a) => a.questionId === question.id)
    if (existing) {
      setLocked(true)
      setIsCorrect(existing.isCorrect)
      setFeedbackCopy(existing.feedbackDisplay || '')
      setSelectedIndex(question.mode === 'multiple_choice' ? question.options.indexOf(existing.given) : null)
      setTypedValue(question.mode === 'type' ? existing.given : '')
      setLastAwardedXp(existing.awardedXp ?? XP_PER_CORRECT)
      setStreakBonus(existing.streakBonus || 0)
    } else {
      setLocked(false)
      setIsCorrect(null)
      setFeedbackCopy('')
      setSelectedIndex(null)
      setTypedValue('')
      setStreakBonus(0)
    }
    setEliminatedIndex(null)
    setTypeHint(null)
  }, [question])

  if (!currentRound || !question) return null

  function recordAnswer(given, correct) {
    const feedback = pickRandom(correct ? CORRECT_FEEDBACK : WRONG_FEEDBACK)
    const newStreak = correct ? (currentRound.streak || 0) + 1 : 0
    const bonus = correct ? getStreakBonus(newStreak) : 0
    const awardedXp = correct ? XP_PER_CORRECT + bonus : 0
    const answer = {
      questionId: question.id,
      given,
      isCorrect: correct,
      topic: question.topic,
      feedbackDisplay: feedback.display,
      awardedXp,
      streakBonus: bonus,
    }

    updateState({
      currentRound: {
        ...currentRound,
        answers: [...answers, answer],
        score: currentRound.score + awardedXp,
        streak: newStreak,
      },
    })
    setIsCorrect(correct)
    setFeedbackCopy(feedback.display)
    setLocked(true)
    setLastAwardedXp(awardedXp)
    setStreakBonus(bonus)
    speak(bonus > 0 ? `${feedback.speech} That's a ${newStreak} streak bonus!` : feedback.speech)
  }

  function handleUseHint() {
    if (locked || eliminatedIndex !== null || typeHint !== null) return

    if (question.mode === 'multiple_choice') {
      const wrongIndices = question.options
        .map((_, index) => index)
        .filter((index) => index !== question.correctIndex)
      setEliminatedIndex(pickRandom(wrongIndices))
    } else {
      const firstLetter = question.acceptedAnswers[0][0].toUpperCase()
      setTypeHint(`Starts with "${firstLetter}"`)
    }
  }

  function handleSelectOption(index) {
    if (locked) return
    setSelectedIndex(index)
    recordAnswer(question.options[index], isMultipleChoiceCorrect(question, index))
  }

  function handleSubmitTyped() {
    if (locked) return
    recordAnswer(typedValue.trim(), isTypedAnswerCorrect(question, typedValue))
  }

  function handleBack() {
    if (currentIndex === 0) return
    updateState({ currentRound: { ...currentRound, currentIndex: currentIndex - 1 } })
  }

  function handleQuit() {
    updateState({ screen: 'goodbye' })
  }

  function handleGoHome() {
    updateState({
      selectedCategory: null,
      selectedMode: null,
      questionCount: 10,
      screen: 'home',
    })
  }

  function handleNext() {
    const isAtEndOfOrder = currentIndex === order.length - 1

    if (isAtEndOfOrder) {
      const unansweredIndices = questions
        .map((q, index) => ({ q, index }))
        .filter(({ q }) => !answers.some((a) => a.questionId === q.id))
        .map(({ index }) => index)

      if (unansweredIndices.length === 0) {
        playSound('complete')
        updateState({ currentRound: { ...currentRound, endTime: Date.now() } })
        navigate('results')
        return
      }

      updateState({
        currentRound: {
          ...currentRound,
          order: [...order, ...unansweredIndices],
          currentIndex: currentIndex + 1,
        },
      })
      return
    }

    updateState({ currentRound: { ...currentRound, currentIndex: currentIndex + 1 } })
  }

  const unansweredCount = questions.filter((q) => !answers.some((a) => a.questionId === q.id)).length
  const isFinalStep = currentIndex === order.length - 1 && locked && unansweredCount === 0

  return (
    <div className="flex min-h-svh flex-col items-center gap-8 px-6 py-10 text-white">
      <div className="flex w-full max-w-xl items-center gap-3">
        <motion.button
          type="button"
          onClick={handleQuit}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="rounded-full border border-white/20 px-4 py-1.5 text-sm font-semibold text-slate-300 hover:bg-white/10"
        >
          ✕ Quit
        </motion.button>
        <motion.button
          type="button"
          onClick={handleGoHome}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="rounded-full border border-white/20 px-4 py-1.5 text-sm font-semibold text-slate-300 hover:bg-white/10"
        >
          <span aria-hidden="true">🏠</span> Home
        </motion.button>
      </div>

      <div className="flex w-full max-w-xl items-center justify-between gap-2 pr-12 text-sm text-slate-300 sm:pr-0">
        <span>{state.playerName}</span>
        <span>
          Question {currentIndex + 1} / {order.length}
        </span>
        <span>
          <span aria-hidden="true">⏱</span> {formatTime(elapsedSeconds)}
        </span>
        {currentRound.streak >= 2 && (
          <span className="text-amber-300">
            <span aria-hidden="true">🔥</span> Streak: {currentRound.streak}
          </span>
        )}
        <span className="relative">
          <span aria-hidden="true">⭐</span> {currentRound.score} XP
          <AnimatePresence>
            {locked && isCorrect && (
              <motion.span
                key={`xp-${currentIndex}`}
                initial={{ opacity: 0, y: 0, scale: 0.5 }}
                animate={{ opacity: 1, y: -24, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ type: 'spring', stiffness: 300, damping: 15 }}
                className="absolute -top-2 right-0 font-bold text-emerald-400"
              >
                +{lastAwardedXp} XP
              </motion.span>
            )}
          </AnimatePresence>
        </span>
      </div>

      <motion.div animate={shakeControls} className="flex w-full flex-col items-center gap-8">
        <QuestionCard question={question} />

        {question.mode === 'multiple_choice' ? (
          <MultipleChoiceAnswer
            options={question.options}
            correctIndex={question.correctIndex}
            selectedIndex={selectedIndex}
            locked={locked}
            onSelect={handleSelectOption}
            eliminatedIndex={eliminatedIndex}
          />
        ) : (
          <TypeAnswer
            value={typedValue}
            onChange={setTypedValue}
            onSubmit={handleSubmitTyped}
            locked={locked}
            isCorrect={isCorrect}
          />
        )}

        {typeHint && <p className="text-sm text-amber-300">💡 {typeHint}</p>}

        {!locked && eliminatedIndex === null && typeHint === null && (
          <motion.button
            type="button"
            onClick={handleUseHint}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="rounded-full border border-amber-400/40 px-4 py-1.5 text-sm font-semibold text-amber-300 hover:bg-amber-400/10"
          >
            💡 Use a Hint
          </motion.button>
        )}
      </motion.div>

      {locked && (
        <PythonMascot
          isCorrect={isCorrect}
          message={feedbackCopy}
          explanation={!isCorrect ? question.explanation : null}
        />
      )}

      {locked && streakBonus > 0 && (
        <motion.p
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: 'spring', stiffness: 260, damping: 16 }}
          className="font-bold text-amber-300"
        >
          <span aria-hidden="true">🔥</span> Streak bonus! +{streakBonus} XP
        </motion.p>
      )}

      <div className="flex gap-3">
        {currentIndex > 0 && (
          <motion.button
            type="button"
            onClick={handleBack}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="rounded-full border border-white/20 px-6 py-2 font-semibold text-slate-300 hover:bg-white/10"
          >
            ◀ Back
          </motion.button>
        )}
        <motion.button
          type="button"
          onClick={handleNext}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="rounded-full bg-fuchsia-500 px-8 py-2.5 font-bold hover:bg-fuchsia-400"
        >
          {isFinalStep ? 'Finish ▶' : 'Next ▶'}
        </motion.button>
      </div>
    </div>
  )
}
