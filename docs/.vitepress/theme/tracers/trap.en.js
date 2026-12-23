// (English narration)
import { makeRecorder, only } from './_kit.js'

export const code = `class Solution:
    def trap(self, height: List[int]) -> int:
        left, right = 0, len(height) - 1
        left_max = right_max = 0
        ans = 0
        while left <= right:
            left_max = max(left_max, height[left])
            right_max = max(right_max, height[right])
            if left_max < right_max:
                ans += left_max - height[left]
                left += 1
            else:
                ans += right_max - height[right]
                right -= 1
        return ans
`

export function trace({ height = [] } = {}) {
  const cells = height.map(String)
  if (!height.length) return only(cells, 'Enter at least one bar.')
  if (height.some((h) => h < 0)) return only(cells, 'Bar heights cannot be negative.')
  const n = height.length
  const { steps, snap } = makeRecorder(cells)
  let left = 0
  let right = n - 1
  let lm = 0
  let rm = 0
  let ans = 0
  const water = Array(n).fill(null) // null = 还没结算

  const done = () => {
    const m = {}
    water.forEach((w, i) => { if (w !== null) m[i] = w > 0 ? 'add' : 'drop' })
    return m
  }
  const S = (o) =>
    snap({
      left: left <= right ? left : null,
      right: left <= right ? right : null,
      vars: [
        { name: 'left_max', value: lm },
        { name: 'right_max', value: rm },
        { name: 'ans', value: ans },
      ],
      ...o,
    })

  S({
    line: [3, 4, 5], marks: {},
    say: 'Setup: L and R stand at the two ends, each remembering the tallest wall seen on their own side (left_max, right_max). Green cells are bars that caught water, grey cells are settled but caught none.',
  })

  while (left <= right) {
    lm = Math.max(lm, height[left])
    rm = Math.max(rm, height[right])
    const leftSide = lm < rm
    const i = leftSide ? left : right
    const level = leftSide ? lm : rm
    const w = level - height[i]
    ans += w
    water[i] = w
    S({
      line: leftSide ? [6, 7, 8, 9, 10, 11] : [6, 7, 8, 9, 12, 13, 14],
      window: [Math.min(left, right), Math.max(left, right)],
      marks: done(),
      speaker: leftSide ? 'L' : 'R', mood: w > 0 ? 'happy' : 'calm', moodL: w > 0 ? 'happy' : 'calm', moodR: w > 0 ? 'happy' : 'calm',
      say:
        `Tallest wall on the left ${lm}, on the right ${rm}. ${leftSide ? 'The left wall is lower' : 'The right wall is lower (or equal)'}, ` +
        `so the water level of the bar under ${leftSide ? 'L' : 'R'} (height ${height[i]}) is ${level}: the other side surely has a wall at least that tall.` +
        (w > 0 ? `It holds ${w} unit(s) of water, total ${ans}.` : `It holds no water, total ${ans}.`),
    })
    if (leftSide) left++
    else right--
  }

  S({
    line: 15, marks: done(),
    say: `The two have met and every bar is settled. Answer = ${ans}.`,
  })
  return steps
}
