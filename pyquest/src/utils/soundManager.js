import { Howl } from 'howler'
import startUrl from '../assets/sounds/start.wav'
import completeUrl from '../assets/sounds/complete.wav'
import { setMuted, isMuted } from './audioState'

const sounds = {
  start: new Howl({ src: [startUrl], preload: true }),
  complete: new Howl({ src: [completeUrl], preload: true }),
}

export function setSoundMuted(value) {
  setMuted(value)
}

export function playSound(name) {
  if (isMuted()) return
  sounds[name]?.play()
}
