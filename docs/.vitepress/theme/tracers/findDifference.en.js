// (English narration)
// Leetcode 2215 · Find the Difference of Two Arrays
import { makeRecorder, only } from './_kit.js'

export const code = `class Solution:
    def findDifference(self, nums1: List[int], nums2: List[int]) -> List[List[int]]:
        s1, s2 = set(nums1), set(nums2)
        only1 = []
        for n1 in sorted(s1):
            if n1 not in s2:
                only1.append(n1)
        only2 = []
        for n2 in sorted(s2):
            if n2 not in s1:
                only2.append(n2)
        return [only1, only2]
`

const uniq = (a) => [...new Set(a)].sort((x, y) => x - y)

export function trace({ nums1 = [], nums2 = [] } = {}) {
  if (!nums1.length || !nums2.length) return only([], 'Both arrays need at least one number.')
  const s1 = uniq(nums1)
  const s2 = uniq(nums2)
  const { steps, snap } = makeRecorder(nums1.map(String))
  const only1 = []
  const only2 = []
  const V = () => [
    { name: 's1', kind: 'set', value: s1 },
    { name: 's2', kind: 'set', value: s2 },
    { name: 'only1', value: `[${only1.join(',')}]` },
    { name: 'only2', value: `[${only2.join(',')}]` },
  ]

  snap({ cells: nums1.map(String), line: 3, vars: [], say: 'Setup: look at nums1 first.' })
  snap({
    cells: s1.map(String), line: 3, vars: V(),
    say: `Remove duplicates from each array, giving two rosters: s1 = {${s1.join(',')}}, s2 = {${s2.join(',')}}. A repeated number is kept only once.`,
  })

  const m1 = {}
  s1.forEach((x, i) => {
    const out = !s2.includes(x)
    if (out) only1.push(x)
    m1[i] = out ? 'add' : 'drop'
    snap({
      cells: s1.map(String), right: i, marks: { ...m1 }, line: out ? [5, 6, 7] : [5, 6], vars: V(), speaker: 'R', mood: out ? 'happy' : 'calm', moodR: out ? 'happy' : 'calm',
      say: out ? `${x} from s1 is not on the s2 roster, so it is unique to nums1. Record it.` : `${x} from s1 is also on the s2 roster, so it is not unique. Skip.`,
    })
  })

  snap({ cells: s2.map(String), line: 8, vars: V(), say: 'Done with what is unique to nums1. Now the other way round: find what is unique to nums2.' })

  const m2 = {}
  s2.forEach((x, i) => {
    const out = !s1.includes(x)
    if (out) only2.push(x)
    m2[i] = out ? 'add' : 'drop'
    snap({
      cells: s2.map(String), right: i, marks: { ...m2 }, line: out ? [9, 10, 11] : [9, 10], vars: V(), speaker: 'R', mood: out ? 'happy' : 'calm', moodR: out ? 'happy' : 'calm',
      say: out ? `${x} from s2 is not on the s1 roster, so it is unique to nums2. Record it.` : `${x} from s2 is also on the s1 roster. Skip.`,
    })
  })

  snap({ cells: s2.map(String), marks: m2, line: 12, vars: V(), say: `Both sides are checked. Answer = ${JSON.stringify([only1, only2])}.` })
  return steps
}
