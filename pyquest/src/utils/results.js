const RANKS = [
  { min: 100, label: 'Python Perfectionist 👑' },
  { min: 90, label: 'Code Wizard 🧙' },
  { min: 80, label: 'Loop Legend 🔁' },
  { min: 70, label: 'Bug Buster 🐛' },
  { min: 60, label: 'Python Padawan 🧑‍🎓' },
  { min: 50, label: 'Syntax Sleuth 🔍' },
  { min: 40, label: 'Code Rookie 🌱' },
  { min: 25, label: 'Curious Coder 🔎' },
  { min: 0, label: 'Just Getting Started 🚀' },
]

export function getRank(accuracyPercent) {
  return RANKS.find((rank) => accuracyPercent >= rank.min).label
}

export function computeStats(currentRound) {
  const { answers, score, startTime, endTime } = currentRound
  const total = answers.length
  const correctCount = answers.filter((a) => a.isCorrect).length
  const wrongCount = total - correctCount
  const accuracyPercent = total === 0 ? 0 : Math.round((correctCount / total) * 100)
  const totalSeconds = Math.max(0, Math.round(((endTime ?? Date.now()) - startTime) / 1000))
  const avgSecondsPerQuestion = total === 0 ? 0 : totalSeconds / total

  return {
    total,
    correctCount,
    wrongCount,
    accuracyPercent,
    totalSeconds,
    avgSecondsPerQuestion,
    score,
  }
}

export function computeFocusAreas(answers) {
  const missCounts = {}
  for (const answer of answers) {
    if (!answer.isCorrect) {
      missCounts[answer.topic] = (missCounts[answer.topic] || 0) + 1
    }
  }
  return Object.entries(missCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 2)
    .map(([topic]) => topic)
}
