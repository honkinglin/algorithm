// (English narration)
import { makeRecorder, win, only, arr } from './_kit.js'

export const code = `class Solution:
    def minOperations(self, nums: List[int], x: int) -> int:
        target = sum(nums) - x
        if target < 0:
            return -1
        left = s = 0
        best = -1
        for right, v in enumerate(nums):
            s += v
            while s > target:
                s -= nums[left]
                left += 1
            if s == target:
                best = max(best, right - left + 1)
        return -1 if best < 0 else len(nums) - best
`

export function trace({ nums = [], x = 0 } = {}) {
  const cells = nums.map(String)
  if (!cells.length) return only(cells, 'Enter at least one number.')
  if (nums.some((v) => v <= 0)) return only(cells, 'nums in this problem are all positive integers.')
  const { steps, snap } = makeRecorder(cells)
  const n = nums.length
  const total = nums.reduce((a, b) => a + b, 0)
  const target = total - x
  let left = 0
  let s = 0
  let best = -1
  let bestRange = null

  const S = (o) =>
    snap({
      left,
      best: bestRange,
      vars: [
        { name: 'target', value: target },
        { name: 's', value: s },
        { name: 'left', value: left },
        { name: 'right', value: o.right ?? '—' },
        { name: 'best', value: best },
      ],
      ...o,
    })

  S({
    line: 3,
    say: `Flip the view: total ${total}, we take ${x} from the two ends → keep a middle bracelet weighing exactly ${target}, the longer the better.`,
  })
  if (target < 0) {
    S({ line: [4, 5], say: `x is larger than the total, no way to reach it. Answer = -1.` })
    return steps
  }

  for (let right = 0; right < n; right++) {
    const v = nums[right]
    s += v
    let shrunk = false

    if (s > target) {
      shrunk = true
      S({
        right, line: [8, 9, 10], window: win(left, right), marks: { [right]: 'conflict' },
        speaker: 'R', mood: 'surprised', moodR: 'surprised',
        say: `R threads ${v}, bracelet weight ${s}, over ${target}! L removes from the tail.`,
      })
      while (s > target) {
        const out = nums[left]
        s -= out
        left++
        S({
          right, line: [11, 12], window: win(left, right), marks: { [left - 1]: 'drop' },
          speaker: 'L',
          say: `L removes ${out}, bracelet weight ${s}.` +
            (s > target ? 'Still too heavy, keep removing.' : s < target ? 'Too light now, R moves on.' : ''),
        })
      }
    }

    if (s === target) {
      const len = right - left + 1
      const rec = len > best
      if (rec) {
        best = len
        bestRange = win(left, right)
      }
      S({
        right, line: shrunk ? [13, 14] : [8, 9, 13, 14], window: win(left, right),
        marks: len ? { [right]: 'add' } : {},
        speaker: 'R', mood: rec ? 'happy' : 'calm', moodR: rec ? 'happy' : 'calm',
        say: `${shrunk ? '' : `R threads ${v}, `}The bracelet weighs exactly ${target}! Length ${len}${rec ? ', a new record 🎉' : `, not above the record ${best}.`}`,
      })
    } else if (!shrunk) {
      S({
        right, line: [8, 9, 13], window: win(left, right), marks: { [right]: 'add' },
        speaker: 'R',
        say: `R threads ${v}, bracelet weight ${s}, not yet ${target}, keep going.`,
      })
    }
  }

  const marks = {}
  if (best >= 0) for (let i = 0; i < n; i++) if (!bestRange || i < bestRange[0] || i > bestRange[1]) marks[i] = 'drop'
  S({
    line: 15, window: bestRange, marks,
    say: best < 0
      ? `Done! No middle bracelet weighs exactly ${target}. Answer = -1.`
      : `Done! Keep ${bestRange ? arr(nums.slice(bestRange[0], bestRange[1] + 1)) : 'an empty bracelet'} in the middle and take ${n - best} from the two ends (crossed out). Answer = ${n - best}.`,
  })
  return steps
}
