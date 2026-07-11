const KEYS = {
  playerName: 'pyquest.playerName',
  soundOn: 'pyquest.soundOn',
  bestScore: 'pyquest.bestScore',
  scoreHistory: 'pyquest.scoreHistory',
  dailyChallenge: 'pyquest.dailyChallenge',
}

const SCORE_HISTORY_LIMIT = 10

function getItem(key) {
  try {
    return window.localStorage.getItem(key)
  } catch {
    return null
  }
}

function setItem(key, value) {
  try {
    window.localStorage.setItem(key, value)
  } catch {
    // localStorage unavailable (e.g. private browsing) — fail silently, state still works in-memory
  }
}

export function getPlayerName() {
  return getItem(KEYS.playerName) || ''
}

export function setPlayerName(name) {
  setItem(KEYS.playerName, name)
}

export function getSoundOn() {
  const raw = getItem(KEYS.soundOn)
  return raw === null ? true : raw === 'true'
}

export function setSoundOn(soundOn) {
  setItem(KEYS.soundOn, String(soundOn))
}

export function getBestScore() {
  const raw = getItem(KEYS.bestScore)
  return raw === null ? null : Number(raw)
}

export function setBestScore(score) {
  setItem(KEYS.bestScore, String(score))
}

export function getScoreHistory() {
  const raw = getItem(KEYS.scoreHistory)
  if (!raw) return []
  try {
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function addScoreToHistory(entry) {
  const history = [entry, ...getScoreHistory()].slice(0, SCORE_HISTORY_LIMIT)
  setItem(KEYS.scoreHistory, JSON.stringify(history))
  return history
}

export function getDailyChallengeRecord() {
  const raw = getItem(KEYS.dailyChallenge)
  if (!raw) return null
  try {
    return JSON.parse(raw)
  } catch {
    return null
  }
}

export function setDailyChallengeRecord(record) {
  setItem(KEYS.dailyChallenge, JSON.stringify(record))
}
