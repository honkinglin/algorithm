// (English narration)
import { makeRecorder, win, only } from './_kit.js'

export const code = `class Solution:
    def minimumLength(self, s: str) -> int:
        left, right = 0, len(s) - 1
        while left < right and s[left] == s[right]:
            char = s[left]
            while left <= right and s[left] == char:
                left += 1
            while left <= right and s[right] == char:
                right -= 1
        return right - left + 1
`

export function trace({ s = '' } = {}) {
  const c = [...s]
  if (!c.length) return only([], 'Enter at least one character.')
  const { steps, snap } = makeRecorder(c)
  let l = 0
  let r = c.length - 1
  const out = () => {
    const m = {}
    for (let i = 0; i < l; i++) m[i] = 'drop'
    for (let i = r + 1; i < c.length; i++) m[i] = 'drop'
    return m
  }
  const S = (o) =>
    snap({
      left: l <= r ? l : null, right: l <= r ? r : null, window: win(l, r), marks: out(),
      vars: [{ name: 'left', value: l }, { name: 'right', value: r }, { name: 'length left', value: Math.max(0, r - l + 1) }],
      ...o,
    })

  S({ line: 3, say: 'Setup: L stands at the far left, R at the far right. If both ends hold the same character, the whole runs of it at both ends can be cut off together.' })

  while (l < r && c[l] === c[r]) {
    const ch = c[l]
    const l0 = l
    const r0 = r
    while (l <= r && c[l] === ch) l++
    while (l <= r && c[r] === ch) r--
    const cut = {}
    for (let i = l0; i < l; i++) cut[i] = 'conflict'
    for (let i = r + 1; i <= r0; i++) cut[i] = 'conflict'
    const all = l > r
    S({
      line: [4, 5, 6, 7, 8, 9], marks: { ...out(), ...cut }, speaker: 'L', mood: all ? 'happy' : 'calm', moodL: all ? 'happy' : 'calm', moodR: all ? 'happy' : 'calm',
      say: all
        ? `Both ends are "${ch}" and the whole string is "${ch}", so cut everything, nothing is left.`
        : `Both ends are "${ch}". L skips ${l - l0} consecutive "${ch}" on the left, R skips ${r0 - r} consecutive "${ch}" on the right, and both ends are cut together.`,
    })
  }

  const len = r - l + 1
  S({
    line: 10,
    say:
      l > r
        ? 'The string has been cut away completely. Answer = 0.'
        : l === r
          ? `Only one character "${c[l]}" is left. Prefix and suffix may not overlap, so no more cuts. Answer = ${len}.`
          : `The ends differ (left "${c[l]}", right "${c[r]}"), so no more cuts. ${len} characters remain. Answer = ${len}.`,
  })
  return steps
}
