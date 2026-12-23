// (English narration)
import { makeRecorder, win, only } from './_kit.js'

export const code = `class Solution:
    def moveZeroes(self, nums: List[int]) -> None:
        left = 0
        for right in range(len(nums)):
            if nums[right] != 0:
                nums[left], nums[right] = nums[right], nums[left]
                left += 1
`

export function trace({ nums = [] } = {}) {
  if (!nums.length) return only([], 'Enter at least one number.')
  const a = [...nums]
  const { steps, snap } = makeRecorder(a.map(String))
  let left = 0
  const fin = () => JSON.stringify(a)
  const S = ({ right = null, ...o }) =>
    snap({
      cells: a.map(String), left, right,
      window: win(0, left - 1),
      vars: [{ name: 'left', value: left }, { name: 'right', value: right ?? '—' }],
      ...o,
    })

  S({ line: 3, say: 'Setup: L guards the next free spot of the "non-zero zone" (left = 0), R scans from front to back. Goal: all non-zeros first in their original order, so the zeros get pushed to the back.' })

  for (let right = 0; right < a.length; right++) {
    if (a[right] === 0) {
      S({
        right, line: [4, 5], marks: { [right]: 'conflict' }, speaker: 'R', mood: 'surprised', moodR: 'surprised',
        say: `R sees 0 at index ${right}, skip it. L stays put, still guarding the free spot at index ${left}.`,
      })
      continue
    }
    const v = a[right]
    const same = left === right
    ;[a[left], a[right]] = [a[right], a[left]]
    left++
    S({
      right, line: [4, 5, 6, 7], marks: { [left - 1]: 'add' }, speaker: 'R', mood: 'happy', moodL: 'happy', moodR: 'happy',
      say: same
        ? `R sees ${v} at index ${right}, non-zero. L is standing on this very cell, so it swaps with itself (no change) and steps forward.`
        : `R sees ${v} at index ${right}, non-zero. Swap with the cell L guards, index ${left - 1} (which holds 0): ${v} moves to the front and the 0 to the back. L steps forward.`,
    })
  }

  S({ line: 7, marks: {}, say: `Scan complete: everything left of L is non-zero, everything after is 0. Answer = ${fin()}.` })
  return steps
}
