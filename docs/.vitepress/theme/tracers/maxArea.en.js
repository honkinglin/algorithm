// (English narration)
import { makeRecorder, only } from './_kit.js'

export const code = `class Solution:
    def maxArea(self, height: List[int]) -> int:
        left, right = 0, len(height) - 1
        ans = 0
        while left < right:
            area = (right - left) * min(height[left], height[right])
            ans = max(ans, area)
            if height[left] < height[right]:
                left += 1
            else:
                right -= 1
        return ans
`

export function trace({ height = [] } = {}) {
  const cells = height.map(String)
  if (height.length < 2) return only(cells, 'At least two boards are needed.')
  if (height.some((h) => h < 0)) return only(cells, 'Board heights cannot be negative.')
  const { steps, snap } = makeRecorder(cells)
  let left = 0
  let right = height.length - 1
  let ans = 0
  let best = null

  const outside = () => {
    const m = {}
    for (let i = 0; i < left; i++) m[i] = 'drop'
    for (let i = right + 1; i < height.length; i++) m[i] = 'drop'
    return m
  }
  const S = (o) =>
    snap({
      left,
      right,
      best,
      vars: [
        { name: 'left', value: left },
        { name: 'right', value: right },
        { name: 'ans', value: ans },
      ],
      ...o,
    })

  S({
    line: [3, 4], window: [left, right],
    say: `Setup: L stands at the far left, R at the far right, and the two boards form the bucket. Best capacity ans = 0.`,
  })

  while (left < right) {
    const hl = height[left]
    const hr = height[right]
    const w = right - left
    const h = Math.min(hl, hr)
    const area = w * h
    const rec = area > ans
    if (rec) {
      ans = area
      best = [left, right]
    }
    const moveLeft = hl < hr
    const who = moveLeft ? 'L' : 'R'
    const why = hl === hr ? `Both boards are equally tall, so either may move; we agree that R moves.` : `The shorter one is ${who} (height ${h}), so it steps one place inward.`
    S({
      line: moveLeft ? [5, 6, 7, 8, 9] : [5, 6, 7, 8, 10, 11],
      window: [left, right],
      marks: { ...outside(), [moveLeft ? left : right]: 'conflict' },
      speaker: moveLeft ? 'L' : 'R', mood: rec ? 'happy' : 'calm', moodL: rec ? 'happy' : 'calm', moodR: rec ? 'happy' : 'calm',
      say: `Width ${w}, water can only reach the shorter board ${h}, capacity ${w} × ${h} = ${area}, ${rec ? 'a new record 🎉' : `not above the record ${ans}`}. ${why}`,
    })
    if (moveLeft) left++
    else right--
  }

  S({
    line: 12, window: null, marks: {},
    say: best
      ? `The two have met, no more bucket to build. The biggest bucket uses boards ${best[0]} and ${best[1]} (green dashed line). Answer = ${ans}.`
      : `The two have met. Answer = ${ans}.`,
  })
  return steps
}
