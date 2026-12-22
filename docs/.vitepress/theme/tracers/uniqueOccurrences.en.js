// (English narration)
// Leetcode 1207 · Unique Number of Occurrences
import { makeRecorder, only } from './_kit.js'

export const code = `class Solution:
    def uniqueOccurrences(self, arr: List[int]) -> bool:
        count = Counter(arr)
        occurrences = set()
        for freq in count.values():
            if freq in occurrences:
                return False
            occurrences.add(freq)
        return True
`

export function trace({ arr = [] } = {}) {
  if (!arr.length) return only([], 'Please enter at least one number.')
  const { steps, snap } = makeRecorder(arr.map(String))
  const count = new Map()
  const tally = () => [...count].map(([k, v]) => `${k}×${v}`)

  snap({ line: 3, marks: {}, vars: [{ name: 'tally count', kind: 'set', value: [] }], say: 'Setup: in round one, count how many times each number appears, in the tally count.' })
  const m1 = {}
  arr.forEach((x, i) => {
    count.set(x, (count.get(x) ?? 0) + 1)
    m1[i] = 'add'
    snap({
      right: i, line: 3, marks: { ...m1 }, speaker: 'R',
      vars: [{ name: 'tally count', kind: 'set', value: tally() }],
      say: `Cell ${i} holds ${x}; the tally now shows ${x} appearing ${count.get(x)} time(s).`,
    })
  })

  const pairs = [...count]
  const cells = pairs.map(([k, v]) => `${k}×${v}`)
  const seen = new Set()
  const m2 = {}
  const S = ({ i = null, ...o }) =>
    snap({
      cells, right: i,
      vars: [{ name: 'seen counts occurrences', kind: 'set', value: [...seen] }],
      ...o,
    })
  S({ line: 4, say: `Counting done: ${tally().join(', ')} (number×count). Round two: put each count into a set and see whether any repeats.` })

  for (let i = 0; i < pairs.length; i++) {
    const [k, f] = pairs[i]
    if (seen.has(f)) {
      m2[i] = 'conflict'
      S({
        i, line: [5, 6, 7], marks: { ...m2 }, speaker: 'R', mood: 'surprised', moodR: 'surprised',
        say: `${k} appears ${f} time(s), but the set already has ${f}: two numbers occur the same number of times. Answer = false.`,
      })
      return steps
    }
    seen.add(f)
    m2[i] = 'add'
    S({ i, line: [5, 6, 8], marks: { ...m2 }, speaker: 'R', mood: 'happy', moodR: 'happy', say: `${k} appears ${f} time(s); the set does not have ${f} yet, so add it.` })
  }

  S({ line: 9, marks: { ...m2 }, say: 'Every count went in without a repeat. Answer = true.' })
  return steps
}
