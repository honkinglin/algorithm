// Leetcode 1679 · Max Number of K-Sum Pairs (English narration)
// Story: sort the numbers into a line. L stands at the smallest, R at the largest:
// sum too big -> R leaves, sum too small -> L leaves, sum == k -> they pair up and both leave.
import { makeRecorder, only } from './_kit.js'

export const code = `class Solution:
    def maxOperations(self, nums: List[int], k: int) -> int:
        nums.sort()
        l, r = 0, len(nums) - 1
        ans = 0
        while l < r:
            if nums[l] + nums[r] > k:
                r -= 1
            elif nums[l] + nums[r] < k:
                l += 1
            else:
                ans += 1
                l += 1
                r -= 1
        return ans
`

export function trace({ nums = [], k = 0 } = {}) {
  if (!nums.length) return only([], 'Please enter at least one number.')
  if (nums.length > 12) return only([], 'At most 12 numbers.')
  const sorted = [...nums].sort((a, b) => a - b)
  const cells = sorted.map(String)
  const n = sorted.length
  const { steps, snap } = makeRecorder(cells)
  let l = 0
  let r = n - 1
  let ans = 0
  const done = []
  const outside = () => {
    const m = {}
    for (let i = 0; i < l; i++) m[i] = 'drop'
    for (let i = r + 1; i < n; i++) m[i] = 'drop'
    done.forEach((i) => { m[i] = 'add' })
    return m
  }
  const S = (o) =>
    snap({
      left: l < n ? l : null, right: r >= 0 ? r : null, window: l <= r ? [l, r] : null,
      vars: [{ name: 'k', value: k }, { name: 'l', value: l }, { name: 'r', value: r }, { name: 'ans', value: ans }],
      ...o,
      marks: { ...outside(), ...(o.marks ?? {}) },
    })
  S({ line: [3, 4, 5], speaker: 'K', say: `Sort first${nums.some((v, i) => v !== sorted[i]) ? `, the array becomes [${sorted.join(',')}]` : ' (it was already sorted)'}. Each operation removes two numbers that sum to ${k}. L stands at the smallest, R at the largest. 0 pairs so far.` })
  while (l < r) {
    const s = sorted[l] + sorted[r]
    const expr = `${sorted[l]} + ${sorted[r]} = ${s}`
    if (s > k) {
      S({ line: [6, 7, 8], marks: { [r]: 'conflict' }, speaker: 'R', mood: 'surprised', moodR: 'surprised', say: `${expr}, bigger than ${k}. Moving L right only makes it larger, so the rightmost ${sorted[r]} is too big for anyone. R leaves (r moves left).` })
      r--
    } else if (s < k) {
      S({ line: [6, 9, 10], marks: { [l]: 'conflict' }, speaker: 'L', mood: 'surprised', moodL: 'surprised', say: `${expr}, smaller than ${k}. Moving R left only makes it smaller, so the leftmost ${sorted[l]} is too small for anyone. L leaves (l moves right).` })
      l++
    } else {
      ans++
      done.push(l, r)
      S({ line: [6, 11, 12, 13, 14], marks: { [l]: 'add', [r]: 'add' }, speaker: 'R', mood: 'happy', moodL: 'happy', moodR: 'happy', say: `${expr}, exactly ${k}! A pair. Remove them and add 1 operation: ${ans} pair(s) now. Both step toward the middle.` })
      l++
      r--
    }
  }
  snap({ marks: outside(), vars: [{ name: 'k', value: k }, { name: 'ans', value: ans }], line: [15], speaker: 'N', mood: 'happy', say: `They met, no more pairs. Answer = ${ans}.` })
  return steps
}
