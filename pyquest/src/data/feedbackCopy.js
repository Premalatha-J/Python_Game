export const CORRECT_FEEDBACK = [
  { display: 'Nailed it! 🎯', speech: 'Yes! Nailed it! Great job!' },
  { display: 'Boom! Correct 💥', speech: 'Boom! Correct! Awesome work!' },
  { display: "You're on fire 🔥", speech: "Woohoo! You're on fire! Keep it up!" },
  { display: 'Way to go! ⭐', speech: 'Way to go! That was excellent!' },
]

export const WRONG_FEEDBACK = [
  { display: "Almost! Here's the trick 👇", speech: "Ooh, so close! Check this out!" },
  { display: 'No worries — now you know! 💡', speech: "No worries at all! Now you know! You've got this!" },
  { display: 'Good try! 🌱', speech: "Nice try! Let's keep going, you can do it!" },
]

export function pickRandom(list) {
  return list[Math.floor(Math.random() * list.length)]
}
