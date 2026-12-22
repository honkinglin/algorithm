// (English narration)
// Leetcode 383 · Ransom Note
import { makeRecorder, only } from './_kit.js'

export const code = `class Solution:
    def canConstruct(self, ransomNote: str, magazine: str) -> bool:
        cache = {}
        for ch in magazine:
            cache[ch] = cache.get(ch, 0) + 1
        for ch in ransomNote:
            if cache.get(ch, 0) == 0:
                return False
            cache[ch] -= 1
        return True
`

export function trace({ ransomNote = '', magazine = '' } = {}) {
  const note = [...ransomNote]
  const mag = [...magazine]
  if (!note.length || !mag.length) return only([], 'The ransom note and the magazine both need at least one character.')
  const { steps, snap } = makeRecorder(mag)
  const cache = new Map()
  const stock = () => [...cache].map(([k, v]) => `${k}×${v}`)
  const S = ({ cells, i = null, marks = {}, ...o }) =>
    snap({ cells, right: i, marks, vars: [{ name: 'stock cache', kind: 'set', value: stock() }], ...o })

  S({ cells: mag, line: 3, say: 'Setup: first record how many of each letter the magazine has in a “stock book” (a hash table). R counts them one by one.' })

  const m1 = {}
  mag.forEach((ch, i) => {
    cache.set(ch, (cache.get(ch) ?? 0) + 1)
    m1[i] = 'add'
    S({
      cells: mag, i, line: [4, 5], marks: { ...m1 }, speaker: 'R',
      say: `Magazine letter ${i} is “${ch}”; the stock of “${ch}” is now ${cache.get(ch)}.`,
    })
  })

  S({ cells: note, line: 6, say: 'The magazine is counted. Now read the ransom note: each letter used is taken out of stock.' })

  const m2 = {}
  for (let i = 0; i < note.length; i++) {
    const ch = note[i]
    if ((cache.get(ch) ?? 0) === 0) {
      m2[i] = 'conflict'
      S({
        cells: note, i, line: [6, 7, 8], marks: { ...m2 }, speaker: 'R', mood: 'surprised', moodR: 'surprised',
        say: `Ransom note letter ${i} is “${ch}”: ${cache.has(ch) ? `the stock of “${ch}” is used up` : `the stock has no “${ch}” at all`}, so the note cannot be built. Answer = false.`,
      })
      return steps
    }
    cache.set(ch, cache.get(ch) - 1)
    m2[i] = 'add'
    S({
      cells: note, i, line: [6, 7, 9], marks: { ...m2 }, speaker: 'R', mood: 'happy', moodR: 'happy',
      say: `Ransom note letter ${i} is “${ch}”: in stock, take one, ${cache.get(ch)} of “${ch}” left.`,
    })
  }

  S({ cells: note, line: 10, marks: { ...m2 }, say: 'Every letter of the ransom note was found in stock. Answer = true.' })
  return steps
}
