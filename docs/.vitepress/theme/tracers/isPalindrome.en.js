// (English narration)
import { makeRecorder, only } from './_kit.js'

export const code = `class Solution:
    def isPalindrome(self, s: str) -> bool:
        left, right = 0, len(s) - 1
        while left < right:
            while left < right and not s[left].isalnum():
                left += 1
            while left < right and not s[right].isalnum():
                right -= 1
            if s[left].lower() != s[right].lower():
                return False
            left += 1
            right -= 1
        return True
`

const isAlnum = (c) => /[a-z0-9]/i.test(c)
const show = (c) => (c === ' ' ? '␣' : c)

export function trace({ s = '' } = {}) {
  const chars = [...s]
  const cells = chars.map(show)
  if (!chars.length) return only(cells, 'Enter at least one character.')
  const { steps, snap } = makeRecorder(cells)
  let left = 0
  let right = chars.length - 1

  const outside = () => {
    const m = {}
    for (let i = 0; i < left; i++) m[i] = 'drop'
    for (let i = right + 1; i < chars.length; i++) m[i] = 'drop'
    return m
  }
  const S = (o) =>
    snap({
      left, right,
      vars: [{ name: 'left', value: left }, { name: 'right', value: right }],
      ...o,
    })

  S({ line: 3, window: [left, right], say: 'Setup: L stands at the far left, R at the far right. Only letters and digits are compared, case ignored; ␣ means a space.' })

  while (left < right) {
    if (!isAlnum(chars[left])) {
      const skipped = []
      while (left < right && !isAlnum(chars[left])) { skipped.push(left); left++ }
      S({
        line: [5, 6], window: [left, right],
        marks: { ...outside(), ...Object.fromEntries(skipped.map((i) => [i, 'conflict'])) },
        speaker: 'L', mood: 'surprised', moodL: 'surprised',
        say: `L hits "${skipped.map((i) => show(chars[i])).join('')}", not a letter or digit, so skips it and moves to index ${left}.`,
      })
    }
    if (!isAlnum(chars[right])) {
      const skipped = []
      while (left < right && !isAlnum(chars[right])) { skipped.push(right); right-- }
      S({
        line: [7, 8], window: [left, right],
        marks: { ...outside(), ...Object.fromEntries(skipped.map((i) => [i, 'conflict'])) },
        speaker: 'R', mood: 'surprised', moodR: 'surprised',
        say: `R hits "${skipped.map((i) => show(chars[i])).join('')}", not a letter or digit, so skips it and moves to index ${right}.`,
      })
    }
    const a = chars[left]
    const b = chars[right]
    const same = a.toLowerCase() === b.toLowerCase()
    if (!same) {
      S({
        line: [9, 10], window: [left, right], marks: { ...outside(), [left]: 'conflict', [right]: 'conflict' },
        speaker: 'R', mood: 'surprised', moodL: 'surprised', moodR: 'surprised',
        say: `L sees "${a}", R sees "${b}": different even ignoring case, so it is not a palindrome. Answer = false.`,
      })
      return steps
    }
    S({
      line: left === right ? [9, 11, 12] : [9, 11, 12], window: [left, right], marks: { ...outside(), [left]: 'add', [right]: 'add' },
      speaker: 'R', mood: 'happy', moodL: 'happy', moodR: 'happy',
      say: left === right
        ? `The two met on the same cell "${a}", which of course matches itself.`
        : `L sees "${a}", R sees "${b}": ${a === b ? 'the same' : 'the same ignoring case'}! Both step inward.`,
    })
    left++
    right--
  }

  snap({
    line: 13, marks: {},
    say: 'The two met in the middle and every letter and digit matched, so it is a palindrome. Answer = true.',
    vars: [{ name: 'left', value: left }, { name: 'right', value: right }],
  })
  return steps
}
