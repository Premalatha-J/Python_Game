import { isMuted } from './audioState'

const PREFERRED_VOICE_PATTERN = /female|zira|samantha|jenny|google us english|us english/i

function pickVoice() {
  const voices = window.speechSynthesis.getVoices()
  return voices.find((voice) => PREFERRED_VOICE_PATTERN.test(voice.name)) || voices[0] || null
}

export function speak(text) {
  if (isMuted()) return
  if (!window.speechSynthesis) return

  window.speechSynthesis.cancel()
  const utterance = new SpeechSynthesisUtterance(text)
  utterance.rate = 1.15
  utterance.pitch = 1.35
  utterance.volume = 1

  const voice = pickVoice()
  if (voice) utterance.voice = voice

  window.speechSynthesis.speak(utterance)
}
