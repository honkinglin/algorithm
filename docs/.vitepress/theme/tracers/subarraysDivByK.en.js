// (English narration)
// Leetcode 974 · Subarray Sums Divisible by K
import { makeRecorder, only } from './_kit.js'

export const code = `class Solution:
    def subarraysDivByK(self, nums: List[int], k: int) -> int:
        pre_sum = 0
        ans = 0
        mod_count = {0: 1}
        for num in nums:
            pre_sum += num
            mod = pre_sum % k
            ans += mod_count.get(mod, 0)
            mod_count[mod] = mod_count.get(mod, 0) + 1
        return ans
`

export function trace({ nums = [], k = 1 } = {}) {
  const cells = nums.map(String)
  if (!nums.length) return only(cells, 'Please enter at least one number.')
  if (!(k >= 1)) return only(cells, 'k must be at least 1.')
  const { steps, snap } = makeRecorder(cells)
  const cnt = new Map([[0, 1]])
  const ends = new Map([[0, [-1]]])
  let pre = 0
  let ans = 0
  const V = () => [
    { name: 'pre_sum', value: pre },
    { name: 'ans', value: ans },
    { name: 'mod_count (clock record)', kind: 'map', value: Object.fromEntries([...cnt].sort((a, b) => a[0] - b[0])) },
  ]
  snap({ line: [3, 4, 5], vars: V(), say: `Setup: the dial has ${k} mark(s). First note “mark 0 has appeared once”, standing for the day before we begin.` })
  const done = {}
  nums.forEach((x, i) => {
    pre += x
    const mod = ((pre % k) + k) % k
    const hit = cnt.get(mod) ?? 0
    ans += hit
    let say = `At ${x}, pre_sum = ${pre}, ${pre} % ${k} = ${mod}, so the hand points at ${mod}. `
    let win = null
    if (hit) {
      const js = ends.get(mod)
      win = [js[js.length - 1] + 1, i]
      say += `${hit} earlier day(s) also pointed at ${mod}, so there are ${hit} more subarray(s) divisible by ${k}: ans = ${ans}.`
    } else say += `No earlier day pointed at ${mod}, so no new subarray here.`
    cnt.set(mod, hit + 1)
    ends.set(mod, [...(ends.get(mod) ?? []), i])
    snap({
      line: [6, 7, 8, 9, 10], vars: V(), right: i, window: win, marks: { ...done, [i]: hit ? 'add' : 'probe' },
      speaker: 'R', mood: hit ? 'happy' : 'calm', moodR: hit ? 'happy' : 'calm', say,
    })
    done[i] = 'drop'
  })
  snap({ line: 11, vars: V(), marks: done, say: `Answer = ${ans}.` })
  return steps
}
