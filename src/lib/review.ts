export interface ReviewResult {
  level: number
  nextReviewDate: number
  interval: number
  easeFactor: number
}

export function calculateNextReview(
  currentLevel: number,
  quality: number
): ReviewResult {
  const intervals = [0, 1, 3, 7, 14, 30, 60, 120]
  let easeFactor = 2.5

  if (quality >= 3) {
    if (currentLevel === 0) {
      return {
        level: 1,
        nextReviewDate: Date.now() + 24 * 60 * 60 * 1000,
        interval: 1,
        easeFactor: 2.5,
      }
    }
    const newLevel = Math.min(currentLevel + 1, intervals.length - 1)
    const interval = intervals[newLevel]
    return {
      level: newLevel,
      nextReviewDate: Date.now() + interval * 24 * 60 * 60 * 1000,
      interval,
      easeFactor,
    }
  }

  const newLevel = Math.max(0, currentLevel - 1)
  const interval = intervals[newLevel]
  return {
    level: newLevel,
    nextReviewDate: Date.now() + 24 * 60 * 60 * 1000,
    interval: 1,
    easeFactor: Math.max(1.3, easeFactor - 0.2),
  }
}

export function getDueWords(savedWords: { word: string; nextReviewDate: number }[]): string[] {
  const now = Date.now()
  return savedWords
    .filter((w) => w.nextReviewDate <= now)
    .map((w) => w.word)
}
