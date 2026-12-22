// (English narration)
// Leetcode 1010 · Pairs of Songs With Total Durations Divisible by 60
import { makeRecorder, only } from './_kit.js'

export const code = `class Solution:
    def numPairsDivisibleBy60(self, time: List[int]) -> int:
        count = [0] * 60
        res = 0
        for t in time:
            mod = t % 60
            complement = (60 - mod) % 60
            res += count[complement]
            count[mod] += 1
        return res
`

export function trace({ time = [] } = {}) {
  if (!time.length) return only([], 'Please enter at least one number.')
  const { steps, snap } = makeRecorder(time.map(String))
  const count = new Map()
  let res = 0
  const book = () => [...count].sort((a, b) => a[0] - b[0]).map(([k, v]) => `rem ${k}×${v}`)
  const S = ({ i = null, ...o }) =>
    snap({
      right: i,
      vars: [{ name: 'notebook count', kind: 'set', value: book() }, { name: 'res', value: res }],
      ...o,
    })

  S({ line: [3, 4], say: 'Setup: the notebook count records “how many earlier songs have each remainder (mod 60)”; it starts empty. R walks from the start; at each song, first look for partners in the notebook, then record the song itself.' })

  const marks = {}
  time.forEach((t, i) => {
    const mod = t % 60
    const comp = (60 - mod) % 60
    const add = count.get(comp) ?? 0
    res += add
    count.set(mod, (count.get(mod) ?? 0) + 1)
    const partners = {}
    if (add > 0) time.slice(0, i).forEach((x, j) => { if (x % 60 === comp) partners[j] = 'add' })
    S({
      i, line: [5, 6, 7, 8, 9], marks: { ...marks, ...partners, [i]: 'probe' }, speaker: 'R', mood: add ? 'happy' : 'calm', moodR: add ? 'happy' : 'calm',
      say:
        `Song ${i} lasts ${t} s, ${t} % 60 = ${mod}. To make a multiple of 60, the partner's remainder must be ${comp}. ` +
        (add ? `The notebook holds ${add} with remainder ${comp}, giving ${add} pair(s), ${res} so far. ` : `The notebook has no remainder ${comp} yet, so no pair. `) +
        `Then record: remainder ${mod} now has ${count.get(mod)}.`,
    })
    marks[i] = 'drop'
  })

  S({ line: 10, marks, say: `Done. Answer = ${res}.` })
  return steps
}
