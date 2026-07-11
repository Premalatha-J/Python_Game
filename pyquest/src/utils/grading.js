export function isMultipleChoiceCorrect(question, selectedIndex) {
  return selectedIndex === question.correctIndex
}

export function isTypedAnswerCorrect(question, rawAnswer) {
  const normalized = rawAnswer.trim().toLowerCase()
  return question.acceptedAnswers.some((accepted) => accepted.trim().toLowerCase() === normalized)
}
