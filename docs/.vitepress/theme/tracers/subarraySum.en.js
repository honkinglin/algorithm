// (English narration)
// Leetcode 560 · Subarray Sum Equals K
import { makeRecorder, only } from './_kit.js'

export const code = `class Solution:
    def subarraySum(self, nums: List[int], k: int) -> int:
        total = 0
        count = 0
        prefix_map = {0: 1}
        for num in nums:
            total += num
            if total - k in prefix_map:
                count += prefix_map[total - k]
            prefix_map[total] = prefix_map.get(total, 0) + 1
        return count
`

export function trace({ nums = [], k = 0 } = {}) {
  const cells = nums.map(String)
  if (!nums.length) return only(cells, 'Please enter at least one number.')
  const { steps, snap } = makeRecorder(cells)
  const map = new Map([[0, 1]])
  const ends = new Map([[0, [-1]]])
  let total = 0
  let count = 0
  const V = () => [
    { name: 'total', value: total },
    { name: 'count', value: count },
    { name: 'prefix_map notebook', kind: 'map', value: Object.fromEntries([...map].sort((a, b) => a[0] - b[0]).map(([x, c]) => [x, c])) },
  ]
  snap({ line: [3, 4, 5], vars: V(), say: `Setup: the target is k = ${k}. First note “total 0 has appeared once” in the notebook, standing for the day before any spending.` })
  const done = {}
  nums.forEach((x, i) => {
    total += x
    const need = total - k
    const hit = map.get(need) ?? 0
    count += hit
    let say = `At ${x}, total = ${total}. To make k = ${k} we need earlier days with total = ${total} − ${k} = ${need}. `
    const marks = { ...done, [i]: hit ? 'add' : 'probe' }
    let win = null
    if (hit) {
      const js = ends.get(need)
      const j = js[js.length - 1]
      win = [j + 1, i]
      say += `The notebook has it ${hit} time(s), so there are ${hit} more subarray(s) summing to ${k}: count = ${count}. `
    } else {
      say += 'The notebook does not have it, so no new subarray here. '
    }
    map.set(total, (map.get(total) ?? 0) + 1)
    ends.set(total, [...(ends.get(total) ?? []), i])
    say += `Then write total ${total} into the notebook.`
    snap({
      line: hit ? [6, 7, 8, 9, 10] : [6, 7, 8, 10], vars: V(), right: i, window: win, marks, speaker: 'R',
      mood: hit ? 'happy' : 'calm', moodR: hit ? 'happy' : 'calm', say,
    })
    done[i] = 'drop'
  })
  snap({ line: 11, vars: V(), marks: done, say: `Answer = ${count}.` })
  return steps
}
