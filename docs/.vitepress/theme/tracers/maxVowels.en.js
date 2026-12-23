// (English narration)
import { makeRecorder, only } from './_kit.js'

export const code = `class Solution:
    def maxVowels(self, s: str, k: int) -> int:
        vowels = set('aeiou')
        count = 0
        for i in range(k):
            if s[i] in vowels:
                count += 1
        ans = count
        for i in range(k, len(s)):
            if s[i - k] in vowels:
                count -= 1
            if s[i] in vowels:
                count += 1
            ans = max(ans, count)
        return ans
`

const V = new Set('aeiou')

export function trace({ s = '', k = 1 } = {}) {
  const cells = [...s]
  if (!cells.length) return only(cells, 'Enter at least one letter.')
  if (!(k >= 1 && k <= cells.length)) return only(cells, `k must be between 1 and ${cells.length}.`)
  const { steps, snap } = makeRecorder(cells)
  let count = 0
  let ans = 0
  const bright = (l, r) => {
    const m = {}
    for (let i = l; i <= r; i++) m[i] = V.has(cells[i]) ? 'add' : 'probe'
    return m
  }
  const S = (o) => snap({ vars: [{ name: 'count', value: count }, { name: 'ans', value: ans }], ...o })

  snap({ line: 3, say: `Setup: the bracelet has a fixed length ${k}. The vowels a e i o u are lit beads; we count the lit beads in each bracelet.` })
  for (let i = 0; i < k; i++) if (V.has(cells[i])) count++
  ans = count
  S({
    line: [4, 5, 6, 7, 8], window: [0, k - 1], left: 0, right: k - 1, marks: bright(0, k - 1),
    speaker: 'R', say: `Thread the first ${k}: ${count} lit bead(s), count = ${count}, ans = ${ans}.`,
  })

  for (let i = k; i < cells.length; i++) {
    const out = cells[i - k]
    const inn = cells[i]
    const lose = V.has(out)
    const gain = V.has(inn)
    if (lose) count--
    if (gain) count++
    const rec = count > ans
    ans = Math.max(ans, count)
    const bits = []
    bits.push(lose ? `L takes off ${out} (lit, −1)` : `L takes off ${out} (not lit)`)
    bits.push(gain ? `R threads ${inn} (lit, +1)` : `R threads ${inn} (not lit)`)
    S({
      line: [9, 10, 11, 12, 13, 14], window: [i - k + 1, i], left: i - k + 1, right: i, marks: { ...bright(i - k + 1, i), [i - k]: 'drop' },
      speaker: 'R', mood: rec ? 'happy' : 'calm', moodR: rec ? 'happy' : 'calm',
      say: `${bits.join(', ')}. ${count} lit bead(s), ` + (rec ? `new record ${ans} 🎉` : `not above the record ${ans}.`),
    })
  }
  S({ line: 15, say: `Every bracelet has been counted. Answer = ${ans}.` })
  return steps
}
