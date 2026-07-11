import { BACKGROUNDS } from '../data/backgrounds'

export function pickNextBackground(lastBackgroundId) {
  const choices = BACKGROUNDS.filter((bg) => bg.id !== lastBackgroundId)
  const pool = choices.length > 0 ? choices : BACKGROUNDS
  return pool[Math.floor(Math.random() * pool.length)].id
}
