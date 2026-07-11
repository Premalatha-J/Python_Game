export const STREAK_MILESTONES = [
  { count: 3, bonus: 5 },
  { count: 5, bonus: 15 },
  { count: 10, bonus: 30 },
]

export function getStreakBonus(streak) {
  const milestone = STREAK_MILESTONES.find((m) => m.count === streak)
  return milestone ? milestone.bonus : 0
}
