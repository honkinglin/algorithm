// (English narration)
// Leetcode 49 · Group Anagrams
import { makeRecorder, only } from './_kit.js'

export const code = `class Solution:
    def groupAnagrams(self, strs: List[str]) -> List[List[str]]:
        groups = defaultdict(list)
        for word in strs:
            key = ''.join(sorted(word))
            groups[key].append(word)
        return list(groups.values())
`

const show = (w) => (w === '' ? '∅' : w)

export function trace({ strs = [] } = {}) {
  const words = Array.isArray(strs) ? strs : String(strs).split(',').map((x) => x.trim()).filter((x) => x !== '')
  if (!words.length) return only([], 'Please enter at least one word.')
  const cells = words.map(show)
  const { steps, snap } = makeRecorder(cells)
  const groups = new Map()
  const drawers = () => [...groups].map(([k, g]) => `${k === '' ? '∅' : k} → ${g.map(show).join(', ')}`)
  const marks = {}

  const S = ({ i = null, ...o }) =>
    snap({
      right: i, marks: { ...marks },
      vars: [{ name: 'drawers groups', kind: 'set', value: drawers() }],
      ...o,
    })

  S({ line: 3, say: 'Setup: a row of drawers (the hash table groups), empty at first. R looks at the words one by one. A word with its letters sorted is the label on a drawer.' })

  words.forEach((w, i) => {
    const key = [...w].sort().join('')
    const had = groups.has(key)
    if (!had) groups.set(key, [])
    groups.get(key).push(w)
    marks[i] = 'add'
    S({
      i, line: [4, 5, 6], marks: { ...marks, [i]: 'probe' }, speaker: 'R', mood: had ? 'happy' : 'calm', moodR: had ? 'happy' : 'calm',
      say: `Word “${show(w)}”: its sorted letters are “${key === '' ? 'empty' : key}”. ` +
        (had ? `Drawer “${key}” exists, put it in; the drawer now holds ${groups.get(key).length}.` : `There is no drawer labeled “${key === '' ? 'empty' : key}”, so open a new one and put it in.`),
    })
  })

  const ans = [...groups.values()]
  S({ line: 7, say: `All words are placed. Each drawer is one group, ${ans.length} group(s). Answer = ${JSON.stringify(ans)}.` })
  return steps
}
