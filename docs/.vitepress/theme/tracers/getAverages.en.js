// (English narration)
import { makeRecorder, only } from './_kit.js'

export const code = `class Solution:
    def getAverages(self, nums: List[int], k: int) -> List[int]:
        n = len(nums)
        avgs = [-1] * n
        size = 2 * k + 1
        if size > n:
            return avgs
        window_sum = sum(nums[:size])
        avgs[k] = window_sum // size
        for i in range(k + 1, n - k):
            window_sum += nums[i + k] - nums[i - k - 1]
            avgs[i] = window_sum // size
        return avgs
`

const show = (a) => `[${a.join(',')}]`

export function trace({ nums = [], k = 0 } = {}) {
  const cells = nums.map(String)
  if (!nums.length) return only(cells, 'Enter at least one number.')
  if (!(k >= 0)) return only(cells, 'k cannot be negative.')
  const n = nums.length
  const size = 2 * k + 1
  const { steps, snap } = makeRecorder(cells)
  const avgs = Array(n).fill(-1)
  let sum = 0
  const S = (o) => snap({ vars: [{ name: 'size', value: size }, { name: 'window_sum', value: sum }, { name: 'avgs', value: show(avgs) }], ...o })

  snap({ line: [3, 4, 5], say: `Setup: radius ${k}, bracelet length = 2×${k}+1 = ${size}. First fill avgs with -1.` })
  if (size > n) {
    S({ line: [6, 7], speaker: 'N', mood: 'calm', say: `The bracelet needs ${size} beads but the array only has ${n}, so nobody has enough. All -1. Answer = ${show(avgs)}.` })
    return steps
  }
  sum = nums.slice(0, size).reduce((a, b) => a + b, 0)
  avgs[k] = Math.floor(sum / size)
  S({
    line: [8, 9], window: [0, size - 1], left: 0, right: size - 1, marks: { [k]: 'add' },
    speaker: 'R', mood: 'happy', moodR: 'happy',
    say: `Thread the first ${size}: total ${sum}. The center is index ${k}, average = ${sum} // ${size} = ${avgs[k]}.`,
  })
  for (let i = k + 1; i < n - k; i++) {
    const inn = nums[i + k]
    const out = nums[i - k - 1]
    sum += inn - out
    avgs[i] = Math.floor(sum / size)
    S({
      line: [10, 11, 12], window: [i - k, i + k], left: i - k, right: i + k, marks: { [i]: 'add', [i - k - 1]: 'drop' },
      speaker: 'R', mood: 'happy', moodR: 'happy',
      say: `Move one step right: thread ${inn}, take off ${out}, total ${sum}. The center is index ${i}, average = ${sum} // ${size} = ${avgs[i]}.`,
    })
  }
  S({ line: 13, say: `Positions without a full radius stay -1, all others are computed. Answer = ${show(avgs)}.` })
  return steps
}
