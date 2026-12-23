// (English narration)
import { makeRecorder, win, only } from './_kit.js'

export const code = `class Solution:
    def maxScore(self, cardPoints: List[int], k: int) -> int:
        n = len(cardPoints)
        total = sum(cardPoints)
        size = n - k
        window_sum = sum(cardPoints[:size])
        min_sum = window_sum
        for i in range(size, n):
            window_sum += cardPoints[i] - cardPoints[i - size]
            min_sum = min(min_sum, window_sum)
        return total - min_sum
`

export function trace({ cardPoints = [], k = 1 } = {}) {
  const cells = cardPoints.map(String)
  const n = cardPoints.length
  if (!n) return only(cells, 'Enter at least one number.')
  if (!(k >= 1 && k <= n)) return only(cells, `k must be between 1 and ${n}.`)
  const { steps, snap } = makeRecorder(cells)
  const total = cardPoints.reduce((a, b) => a + b, 0)
  const size = n - k
  let sum = cardPoints.slice(0, size).reduce((a, b) => a + b, 0)
  let min = sum
  let bestWin = win(0, size - 1)
  const taken = (l, r) => {
    const m = {}
    for (let i = 0; i < n; i++) if (i < l || i > r) m[i] = 'add'
    return m
  }
  const S = (l, r, o) =>
    snap({
      window: win(l, r), best: bestWin, marks: taken(l, r), left: size ? l : null, right: size ? r : null,
      vars: [{ name: 'total', value: total }, { name: 'window_sum (kept)', value: sum }, { name: 'min_sum', value: min }, { name: 'points taken', value: total - sum }],
      ...o,
    })

  snap({ line: [3, 4, 5], say: `Setup: take ${k} cards, which means keeping ${size} consecutive cards in the middle. Total points ${total}. To take the most, keep the least.` })
  S(0, size - 1, {
    line: [6, 7], speaker: 'R',
    say: size ? `First keep the front ${size} cards (0 to ${size - 1}), kept sum ${sum}, taken ${total - sum} (green).` : 'The number to take equals the total, none are kept: take everything.',
  })

  for (let i = size; i < n; i++) {
    const out = cardPoints[i - size]
    const inn = cardPoints[i]
    sum += inn - out
    const rec = sum < min
    if (rec) { min = sum; bestWin = win(i - size + 1, i) }
    S(i - size + 1, i, {
      line: [8, 9, 10], speaker: 'R', mood: rec ? 'happy' : 'calm', moodR: rec ? 'happy' : 'calm',
      say: size
        ? `The kept window moves right: add ${inn}, drop ${out}, kept sum ${sum}, taken ${total - sum}.` + (rec ? 'Less is kept, a new record 🎉' : `Not smaller than the minimum record ${min}.`)
        : `No cards are kept, take ${total}.`,
    })
  }

  S(0, -1, { left: null, right: null, line: 11, window: bestWin, marks: bestWin ? taken(bestWin[0], bestWin[1]) : taken(0, -1), say: `The smallest kept sum is ${min}, so the most we can take is ${total} − ${min}. Answer = ${total - min}.` })
  return steps
}
