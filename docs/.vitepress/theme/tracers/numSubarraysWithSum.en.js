// (English narration)
// Leetcode 930 · Binary Subarrays With Sum
import { makeRecorder, only } from './_kit.js'

export const code = `class Solution:
    def numSubarraysWithSum(self, nums: List[int], goal: int) -> int:
        pre_sum = 0
        count = 0
        freq = {0: 1}
        for num in nums:
            pre_sum += num
            count += freq.get(pre_sum - goal, 0)
            freq[pre_sum] = freq.get(pre_sum, 0) + 1
        return count
`

export function trace({ nums = [], goal = 0 } = {}) {
  const cells = nums.map(String)
  if (!nums.length) return only(cells, 'Please enter at least one number (0 or 1).')
  const { steps, snap } = makeRecorder(cells)
  const freq = new Map([[0, 1]])
  const ends = new Map([[0, [-1]]])
  let pre = 0
  let count = 0
  const V = () => [
    { name: 'pre_sum', value: pre },
    { name: 'count', value: count },
    { name: 'freq notebook', kind: 'map', value: Object.fromEntries([...freq].sort((a, b) => a[0] - b[0])) },
  ]
  snap({ line: [3, 4, 5], vars: V(), say: `Setup: the target is goal = ${goal}. First note “0 coins has appeared once” (the day before we begin).` })
  const done = {}
  nums.forEach((x, i) => {
    pre += x
    const need = pre - goal
    const hit = freq.get(need) ?? 0
    count += hit
    let say = `At ${x}, pre_sum = ${pre}. To make ${goal} we need earlier days holding ${pre} − ${goal} = ${need}. `
    let win = null
    if (hit) {
      const js = ends.get(need)
      win = [js[js.length - 1] + 1, i]
      say += `The notebook has it ${hit} time(s): count goes up by ${hit} to ${count}. `
    } else say += 'The notebook does not have it, so no new subarray here. '
    freq.set(pre, (freq.get(pre) ?? 0) + 1)
    ends.set(pre, [...(ends.get(pre) ?? []), i])
    say += `Then write ${pre} into the notebook.`
    snap({
      line: [6, 7, 8, 9], vars: V(), right: i, window: win, marks: { ...done, [i]: hit ? 'add' : 'probe' },
      speaker: 'R', mood: hit ? 'happy' : 'calm', moodR: hit ? 'happy' : 'calm', say,
    })
    done[i] = 'drop'
  })
  snap({ line: 10, vars: V(), marks: done, say: `Answer = ${count}.` })
  return steps
}
