// (English narration)
import { makeRecorder, win, only, arr } from './_kit.js'

export const code = `class Solution:
    def minSubArrayLen(self, target: int, nums: List[int]) -> int:
        left = s = 0
        ans = inf
        for right, x in enumerate(nums):
            s += x
            while s >= target:
                ans = min(ans, right - left + 1)
                s -= nums[left]
                left += 1
        return 0 if ans == inf else ans
`

export function trace({ target = 0, nums = [] } = {}) {
  const cells = nums.map(String)
  if (!cells.length) return only(cells, 'Enter at least one number.')
  if (nums.some((v) => v <= 0) || target <= 0) return only(cells, 'nums and target in this problem are positive integers.')
  const { steps, snap } = makeRecorder(cells)
  let left = 0
  let s = 0
  let ans = Infinity
  let best = null
  const show = (v) => (v === Infinity ? '∞' : v)

  const S = (o) =>
    snap({
      left,
      best,
      vars: [
        { name: 's', value: `${s} / target=${target}` },
        { name: 'left', value: left },
        { name: 'right', value: o.right ?? '—' },
        { name: 'ans', value: show(ans) },
      ],
      ...o,
    })

  S({ line: [3, 4], say: `Setup: the bracelet is empty and needs to reach weight ${target}. The shortest record starts as ∞.` })

  for (let right = 0; right < nums.length; right++) {
    const x = nums[right]
    s += x
    const ok = s >= target
    S({
      right, line: ok ? [5, 6, 7] : [5, 6], window: win(left, right), marks: { [right]: 'add' },
      speaker: 'R', mood: ok ? 'happy' : 'calm', moodR: ok ? 'happy' : 'calm',
      say: `R threads ${x}, bracelet weight ${s}` + (ok ? `, reaches ${target}, valid!` : `, not yet ${target}, keep going.`),
    })

    while (s >= target) {
      const len = right - left + 1
      const rec = len < ans
      if (rec) {
        ans = len
        best = [left, right]
      }
      const piece = arr(nums.slice(left, right + 1))
      const out = nums[left]
      s -= out
      left++
      const still = s >= target
      S({
        right, line: [8, 9, 10], window: win(left, right), marks: { [left - 1]: 'drop' },
        speaker: 'L', mood: rec ? 'happy' : 'calm', moodL: rec ? 'happy' : 'calm',
        say:
          `Valid bracelet ${piece} has length ${len}${rec ? ', a new shortest record 🎉' : `, not shorter than the record ${ans}`}.` +
          `L removes ${out} to try shorter: weight ${s}, ` +
          (still ? 'still valid!' : 'not enough now, back to R.'),
      })
    }
  }

  S({
    line: 11,
    say: best
      ? `Done! The shortest valid bracelet is ${arr(nums.slice(best[0], best[1] + 1))} (green dashed line). Answer = ${ans}.`
      : `Done! The whole string does not add up to ${target}. Answer = 0.`,
  })
  return steps
}
