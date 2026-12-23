// (English narration)
import { makeRecorder, only } from './_kit.js'

export const code = `class Solution:
    def checkInclusion(self, s1: str, s2: str) -> bool:
        n1, n2 = len(s1), len(s2)
        if n1 > n2:
            return False
        count1 = [0] * 26
        count2 = [0] * 26
        for i in range(n1):
            count1[ord(s1[i]) - ord('a')] += 1
            count2[ord(s2[i]) - ord('a')] += 1
        for i in range(n2 - n1):
            if count1 == count2:
                return True
            count2[ord(s2[i]) - ord('a')] -= 1
            count2[ord(s2[i + n1]) - ord('a')] += 1
        return count1 == count2
`

const tally = (str) => {
  const m = new Map()
  for (const c of str) m.set(c, (m.get(c) ?? 0) + 1)
  return [...m].sort().map(([k, v]) => `${k}×${v}`)
}

export function trace({ s1 = '', s2 = '' } = {}) {
  const a = [...s1]
  const b = [...s2]
  if (!a.length || !b.length) return only([], 's1 and s2 each need at least one character.')
  const n1 = a.length
  const { steps, snap } = makeRecorder(b)
  const want = tally(s1).join(' ')

  if (n1 > b.length) {
    snap({ line: [3, 4, 5], say: `s1 has ${n1} characters, longer than s2 (${b.length}), so s2 cannot contain a permutation of it. Answer = false.` })
    return steps
  }

  snap({ line: [3, 6, 7], say: `Setup: the recipe s1 = "${s1}" needs these counts: ${want}. The bracelet has a fixed length ${n1} and slides along s2.` })

  for (let w = 0; w + n1 <= b.length; w++) {
    const sub = b.slice(w, w + n1).join('')
    const got = tally(sub).join(' ')
    const eq = got === want
    const slide = w === 0 ? 'First thread the first ' + n1 + ' beads into a bracelet. ' : `The bracelet moves right: take off "${b[w - 1]}", thread "${b[w + n1 - 1]}". `
    snap({
      left: w, right: w + n1 - 1, window: [w, w + n1 - 1], marks: eq ? Object.fromEntries(Array.from({ length: n1 }, (_, i) => [w + i, 'add'])) : {},
      line: eq ? [11, 12, 13] : w === 0 ? [8, 9, 10, 11, 12] : [11, 12, 14, 15],
      vars: [{ name: 'recipe count1', kind: 'set', value: tally(s1) }, { name: 'bracelet count2', kind: 'set', value: tally(sub) }],
      speaker: 'R', mood: eq ? 'happy' : 'calm', moodL: eq ? 'happy' : 'calm', moodR: eq ? 'happy' : 'calm',
      say: `${slide}The bracelet holds "${sub}": ${got}.` + (eq ? `Exactly the recipe! s2 contains a permutation of s1. Answer = true.` : 'Not the recipe, keep sliding.'),
    })
    if (eq) return steps
  }

  snap({ line: 16, say: 'No position matches the recipe. Answer = false.' })
  return steps
}
