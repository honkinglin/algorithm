// Leetcode 345 · Reverse Vowels of a String (English narration)
// Story: L and R walk from both ends toward the middle, skip consonants, swap when both stand on vowels, then each steps once.
import { makeRecorder, only } from './_kit.js'

export const code = `class Solution:
    def reverseVowels(self, s: str) -> str:
        vowels = set('aeiouAEIOU')
        l, r = 0, len(s) - 1
        ans = list(s)
        while l < r:
            while l < r and s[l] not in vowels:
                l += 1
            while l < r and s[r] not in vowels:
                r -= 1
            ans[l], ans[r] = ans[r], ans[l]
            l += 1
            r -= 1
        return ''.join(ans)
`

export function trace({ s = '' } = {}) {
  const src = [...String(s)]
  if (!src.length) return only([], 'Please enter at least one letter.')
  if (src.length > 20) return only([], 'At most 20 characters.')
  const vow = new Set('aeiouAEIOU')
  const a = [...src]
  const { steps, snap } = makeRecorder(a)
  let l = 0
  let r = a.length - 1
  const done = {}
  const S = (o) => {
    const marks = {}
    Object.keys(done).forEach((k) => { marks[k] = 'drop' })
    return snap({ cells: a, marks: { ...marks, ...(o.marks || {}) }, left: l <= r ? l : null, right: l <= r ? r : null, vars: [{ name: 'l', value: l }, { name: 'r', value: r }], ...o, ...(o.marks ? { marks: { ...marks, ...o.marks } } : {}) })
  }
  S({ line: [3, 4, 5], speaker: 'K', say: `The vowels are a e i o u (upper and lower case both count). L stands at the far left and R at the far right. Each walks toward the middle, skipping consonants and stopping on a vowel. When both have stopped, swap the two vowels.` })
  while (l < r) {
    while (l < r && !vow.has(src[l])) {
      S({ line: [7, 8], marks: { [l]: 'conflict' }, speaker: 'L', mood: 'calm', say: `L is standing on "${src[l]}", not a vowel, so step right.` })
      l++
    }
    while (l < r && !vow.has(src[r])) {
      S({ line: [9, 10], marks: { [r]: 'conflict' }, speaker: 'R', mood: 'calm', say: `R is standing on "${src[r]}", not a vowel, so step left.` })
      r--
    }
    if (l >= r) {
      S({ line: [6], speaker: 'K', say: l === r ? `They reached the same cell ("${a[l]}"), so no vowel pair is left in the middle.` : 'They met, no vowel pair is left.' })
      break
    }
    const x = a[l]
    const y = a[r]
    ;[a[l], a[r]] = [a[r], a[l]]
    S({ line: [11, 12, 13], marks: { [l]: 'add', [r]: 'add' }, speaker: 'L', mood: 'happy', say: `L is on the vowel "${x}" and R is on the vowel "${y}". Swap them! Cell ${l} becomes "${y}" and cell ${r} becomes "${x}".` })
    done[l] = true
    done[r] = true
    l++
    r--
  }
  S({ line: [14], marks: {}, speaker: 'K', mood: 'happy', say: `All vowels are reversed and no consonant moved. Answer = ${a.join('')}.` })
  return steps
}
