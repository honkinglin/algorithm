// (English narration)
import { makeRecorder, win, only } from './_kit.js'

export const code = `class Solution:
    def reverseString(self, s: List[str]) -> None:
        left, right = 0, len(s) - 1
        while left < right:
            s[left], s[right] = s[right], s[left]
            left += 1
            right -= 1
`

export function trace({ s = [] } = {}) {
  const a = [...s]
  if (!a.length) return only([], 'Enter at least one character.')
  const { steps, snap } = makeRecorder(a.map(String))
  let left = 0
  let right = a.length - 1
  const done = () => {
    const m = {}
    for (let i = 0; i < left; i++) m[i] = 'drop'
    for (let i = right + 1; i < a.length; i++) m[i] = 'drop'
    return m
  }
  const S = (o) =>
    snap({
      cells: a.map(String), left: left <= right ? left : null, right: left <= right ? right : null,
      window: win(left, right), marks: done(),
      vars: [{ name: 'left', value: left }, { name: 'right', value: right }],
      ...o,
    })

  S({ line: 3, say: 'Setup: L stands at the far left, R at the far right. Each time they swap the characters under their feet and each steps inward. Grey = already swapped.' })

  while (left < right) {
    const x = a[left]
    const y = a[right]
    ;[a[left], a[right]] = [a[right], a[left]]
    S({
      line: [4, 5], marks: { ...done(), [left]: 'add', [right]: 'add' }, speaker: 'L', mood: 'happy', moodL: 'happy', moodR: 'happy',
      say: `L stands on "${x}", R on "${y}": swap! Now index ${left} holds "${y}" and index ${right} holds "${x}".`,
    })
    left++
    right--
  }

  snap({
    cells: a.map(String), marks: {}, line: 4,
    say: `The two have met (or passed each other). A character left in the middle is its own mirror and stays. Answer = ${JSON.stringify(a)}.`,
    vars: [{ name: 'left', value: left }, { name: 'right', value: right }],
  })
  return steps
}
