// (English narration)
// Leetcode 2815 · Max Pair Sum in an Array
import { makeRecorder, only } from './_kit.js'

export const code = `class Solution:
    def maxSum(self, nums: List[int]) -> int:
        nums.sort()
        cache = {}
        max_val = -1
        for i in range(len(nums)):
            num = nums[i]
            max_d = 0
            while num:
                max_d = max(max_d, num % 10)
                num //= 10
            if max_d in cache:
                max_val = max(max_val, nums[cache[max_d]] + nums[i])
            cache[max_d] = i
        return max_val
`

const maxDigit = (x) => Math.max(...String(x).split('').map(Number))

export function trace({ nums = [] } = {}) {
  if (!nums.length) return only([], 'Please enter at least one number.')
  const raw = nums.map(String)
  const a = [...nums].sort((x, y) => x - y)
  const cells = a.map(String)
  const { steps, snap } = makeRecorder(raw)
  const cache = new Map()
  let ans = -1
  const marks = {}
  const V = () => [
    { name: 'drawers cache', kind: 'set', value: [...cache].map(([d, i]) => `max digit ${d} → ${a[i]}`) },
    { name: 'max_val', value: ans },
  ]

  snap({ line: 3, say: 'Setup: sort first. After sorting, a later number in the same drawer is always larger than an earlier one.' })
  snap({ cells, line: [4, 5], vars: V(), say: 'Sorted. The cabinet cache records “each largest digit → the biggest number so far”.' })

  a.forEach((x, i) => {
    const d = maxDigit(x)
    const j = cache.get(d)
    let say = `The largest digit of ${x} is ${d}. `
    const extra = {}
    if (j !== undefined) {
      const s = a[j] + x
      const rec = s > ans
      ans = Math.max(ans, s)
      extra[j] = 'add'
      say += `Drawer ${d} already holds ${a[j]}; pair them: ${a[j]} + ${x} = ${s}. ` + (rec ? `New maximum ${ans}. ` : `It does not beat ${ans}. `)
    } else {
      say += `Drawer ${d} is empty, nobody to pair with, so just put it in. `
    }
    cache.set(d, i)
    say += `Drawer ${d} now keeps ${x}.`
    marks[i] = 'drop'
    snap({
      cells, right: i, marks: { ...marks, ...extra, [i]: j !== undefined ? 'add' : 'probe' },
      line: j !== undefined ? [6, 7, 8, 9, 10, 11, 12, 13, 14] : [6, 7, 8, 9, 10, 11, 14], vars: V(),
      speaker: 'R', mood: j !== undefined ? 'happy' : 'calm', moodR: j !== undefined ? 'happy' : 'calm', say,
    })
  })

  snap({ cells, line: 15, marks, vars: V(), say: ans === -1 ? 'No two numbers share the same largest digit. Answer = -1.' : `The largest pair sum is ${ans}. Answer = ${ans}.` })
  return steps
}
