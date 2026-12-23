// (English narration)
import { makeRecorder, only } from './_kit.js'

export const code = `class Solution:
    def isSubsequence(self, s: str, t: str) -> bool:
        i, j = 0, 0
        while i < len(s) and j < len(t):
            if s[i] == t[j]:
                i += 1
            j += 1
        return i == len(s)
`

export function trace({ s = '', t = '' } = {}) {
  const T = [...t]
  const cells = T
  if (!T.length) return only([], 'Enter t (the long string).')
  const { steps, snap } = makeRecorder(cells)
  let i = 0
  const marks = {}
  const S = ({ j = null, ...o }) =>
    snap({
      right: j, marks: { ...marks },
      vars: [
        { name: 's', value: s === '' ? '(empty)' : s },
        { name: 'i', value: i },
        { name: 'j', value: j ?? '—' },
      ],
      ...o,
    })
  const waiting = () => (i < s.length ? `L is waiting for "${s[i]}"` : 'L has found every character it was waiting for')

  S({
    line: 3,
    say: s === ''
      ? 'The password s is empty, so there is nothing to find: the empty string is a subsequence of any string.'
      : `Setup: L holds the password s = "${s}" and waits for character 1, "${s[0]}". R scans the long string t from the start.`,
  })

  for (let j = 0; j < T.length && i < s.length; j++) {
    if (s[i] === T[j]) {
      marks[j] = 'add'
      i++
      S({
        j, line: [4, 5, 6, 7], marks: { ...marks }, speaker: 'L', mood: 'happy', moodL: 'happy', moodR: 'happy',
        say: `R reaches index ${j}, "${T[j]}", just what L was waiting for! Cross one off, ${waiting()}.`,
      })
    } else {
      marks[j] = 'drop'
      S({
        j, line: [4, 5, 7], marks: { ...marks }, speaker: 'R',
        say: `R reaches index ${j}, "${T[j]}"; ${waiting()}, not this one, skip.`,
      })
    }
  }

  const ok = i === s.length
  S({
    line: 8, marks: { ...marks }, right: null,
    say: ok
      ? `All ${s.length} characters of the password showed up in order. Answer = true.`
      : `The long string is exhausted and "${s.slice(i)}" of the password never appeared. Answer = false.`,
  })
  return steps
}
