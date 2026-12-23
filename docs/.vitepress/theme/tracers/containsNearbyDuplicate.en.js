// (English narration)
import { makeRecorder, only } from './_kit.js'

export const code = `class Solution:
    def containsNearbyDuplicate(self, nums: List[int], k: int) -> bool:
        last = {}
        for i, x in enumerate(nums):
            if x in last and i - last[x] <= k:
                return True
            last[x] = i
        return False
`

export function trace({ nums = [], k = 0 } = {}) {
  const cells = nums.map(String)
  if (!nums.length) return only(cells, 'Enter at least one number.')
  const { steps, snap } = makeRecorder(cells)
  const last = new Map()
  const book = () => [...last].map(([x, i]) => `${x}→${i}`)

  const S = (o) => {
    const { i = null, j = null, ...rest } = o
    const pointers = []
    if (j !== null) pointers.push({ name: 'L', index: j, mood: rest.moodL })
    if (i !== null) pointers.push({ name: 'R', index: i, mood: rest.moodR })
    snap({
      pointers,
      vars: [{ name: 'k', value: k }, { name: 'last', kind: 'set', value: book() }],
      ...rest,
    })
  }

  S({ line: 3, say: `Setup: the notebook last stores the latest index of each number and starts empty. R walks forward, checking whether each number has a "twin" within ${k} cells.` })

  for (let i = 0; i < nums.length; i++) {
    const x = nums[i]
    const j = last.get(x)
    const lo = Math.max(0, i - k)
    const near = i - 1 >= lo ? [lo, i - 1] : null
    if (j === undefined) {
      last.set(x, i)
      S({
        i, line: [4, 5, 7], window: near, marks: { [i]: 'probe' }, speaker: 'R',
        say: `R reaches index ${i}, "${x}". The notebook has no "${x}" yet, so record it: ${x} → ${i}.`,
      })
      continue
    }
    const d = i - j
    if (d <= k) {
      S({
        i, j, line: [4, 5, 6], window: near, marks: { [i]: 'add', [j]: 'add' }, speaker: 'R', mood: 'happy', moodL: 'happy', moodR: 'happy',
        say: `R reaches index ${i}, "${x}". "${x}" was last at index ${j}, distance ${i} − ${j} = ${d}, no more than k = ${k}. Found it. Answer = true.`,
      })
      return steps
    }
    last.set(x, i)
    S({
      i, j, line: [4, 5, 7], window: near, marks: { [i]: 'probe', [j]: 'drop' }, speaker: 'R', mood: 'surprised', moodR: 'surprised',
      say: `R reaches index ${i}, "${x}". "${x}" was last at index ${j}, distance ${d}, more than k = ${k}, too far to count. Update the record to the latest position: ${x} → ${i}.`,
    })
  }

  S({ line: 8, marks: {}, say: 'Done: no number found a twin within k cells. Answer = false.' })
  return steps
}
