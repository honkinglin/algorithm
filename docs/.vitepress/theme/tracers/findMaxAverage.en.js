// (English narration)
import { makeRecorder, win, only } from './_kit.js'

export const code = `class Solution:
    def findMaxAverage(self, nums: List[int], k: int) -> float:
        window_sum = sum(nums[:k])
        max_sum = window_sum
        for i in range(k, len(nums)):
            window_sum += nums[i] - nums[i - k]
            max_sum = max(max_sum, window_sum)
        return max_sum / k
`

export function trace({ nums = [], k = 1 } = {}) {
  const cells = nums.map(String)
  if (!nums.length) return only(cells, 'Enter at least one number.')
  if (!(k >= 1 && k <= nums.length)) return only(cells, `k must be between 1 and ${nums.length}.`)
  const { steps, snap } = makeRecorder(cells)
  let sum = nums.slice(0, k).reduce((a, b) => a + b, 0)
  let best = sum
  let bestWin = [0, k - 1]
  const S = (o) =>
    snap({
      best: bestWin,
      vars: [{ name: 'window_sum', value: sum }, { name: 'max_sum', value: best }, { name: 'k', value: k }],
      ...o,
    })

  snap({ line: 3, say: `Setup: the bracelet has a fixed length ${k}. First thread the first ${k} beads and add them up.` })
  S({
    line: [3, 4], window: [0, k - 1], left: 0, right: k - 1, marks: Object.fromEntries(nums.slice(0, k).map((_, i) => [i, 'add'])),
    speaker: 'R', say: `The first bracelet is beads 0 to ${k - 1}, total ${sum}, taken as the maximum for now (average ${sum}/${k}).`,
  })

  for (let i = k; i < nums.length; i++) {
    const out = nums[i - k]
    const inn = nums[i]
    sum += inn - out
    const rec = sum > best
    if (rec) { best = sum; bestWin = [i - k + 1, i] }
    S({
      line: [5, 6, 7], window: [i - k + 1, i], left: i - k + 1, right: i, marks: { [i]: 'add', [i - k]: 'drop' },
      speaker: 'R', mood: rec ? 'happy' : 'calm', moodR: rec ? 'happy' : 'calm',
      say: `R threads bead ${i} (${inn}), L takes off the oldest, bead ${i - k} (${out}). Total = previous + ${inn} − ${out} = ${sum}.` + (rec ? 'A new maximum 🎉' : `Not above the maximum ${best}.`),
    })
  }

  S({ line: 8, window: bestWin, say: `The heaviest bracelet totals ${best}, average = ${best} / ${k}. Answer = ${best / k}.` })
  return steps
}
