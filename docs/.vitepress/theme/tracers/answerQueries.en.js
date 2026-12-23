// (English narration)
import { makeRecorder, only } from './_kit.js'
import { view } from './_bs.js'

export const code = `class Solution:
    def answerQueries(self, nums: List[int], queries: List[int]) -> List[int]:
        nums.sort()
        prefix = [0] * len(nums)
        prefix[0] = nums[0]
        for i in range(1, len(nums)):
            prefix[i] = prefix[i - 1] + nums[i]

        def max_len(target):
            left, right = 0, len(prefix) - 1
            res = -1
            while left <= right:
                mid = (left + right) // 2
                if prefix[mid] <= target:
                    res = mid
                    left = mid + 1
                else:
                    right = mid - 1
            return res + 1

        return [max_len(q) for q in queries]
`

export function trace({ nums = [], queries = [] } = {}) {
  const raw = nums.map(String)
  if (!nums.length || !queries.length) return only(raw, 'nums and queries each need at least one number.')
  if (nums.length > 8 || queries.length > 4) return only(raw, 'At most 8 numbers in nums and 4 queries.')
  if (nums.some((v) => v <= 0) || queries.some((v) => v <= 0)) return only(raw, 'Enter positive integers.')
  const sorted = [...nums].sort((a, b) => a - b)
  const prefix = []
  sorted.forEach((v, i) => prefix.push((i ? prefix[i - 1] : 0) + v))
  const n = nums.length
  const { steps, snap } = makeRecorder(sorted.map(String))
  const ans = []
  let left = 0
  let right = n - 1
  let res = -1
  const pc = prefix.map(String)
  const V = (q, mid = null) => [
    { name: 'target', value: q }, { name: 'left', value: left }, { name: 'right', value: right }, { name: 'res', value: res },
    ...(mid !== null ? [{ name: 'mid', value: mid }] : []),
  ]

  snap({ cells: raw, line: 3, speaker: 'N', say: `The items weigh [${nums.join(',')}]. To fit the most items, always take the lightest, so sort ascending first.` })
  snap({ cells: sorted.map(String), line: 3, speaker: 'N', say: `Sorted: [${sorted.join(',')}].` })
  snap({ cells: pc, line: [4, 5, 6, 7], speaker: 'N', mood: 'happy', say: `Prefix sums: prefix[i] is the total weight of the i+1 lightest items: [${prefix.join(',')}]. It is increasing, so we can binary search.` })

  for (const q of queries) {
    left = 0
    right = n - 1
    res = -1
    snap({ cells: pc, left, right, ...view(n, left, right), vars: V(q), line: [21, 9, 10, 11], speaker: 'N', say: `Weight limit ${q}: find the last position in the prefix sums that is ≤ ${q}. Start with res = -1 (nothing fits).` })
    while (left <= right) {
      const mid = Math.floor((left + right) / 2)
      const v = view(n, left, right, mid)
      v.marks[mid] = 'probe'
      if (prefix[mid] <= q) {
        snap({ cells: pc, left, right, ...v, vars: V(q, mid), line: [12, 13, 14, 15, 16], speaker: 'L', say: `Open index ${mid}: the first ${mid + 1} items weigh ${prefix[mid]}, not over ${q}, they fit! Record res = ${mid}, then see if more fit: left = ${mid + 1}.` })
        res = mid
        left = mid + 1
      } else {
        snap({ cells: pc, left, right, ...v, vars: V(q, mid), line: [12, 13, 14, 17, 18], speaker: 'R', say: `Open index ${mid}: the first ${mid + 1} items weigh ${prefix[mid]}, over ${q}, too heavy. Take fewer: right = ${mid - 1}.` })
        right = mid - 1
      }
    }
    ans.push(res + 1)
    const m = {}
    for (let i = 0; i < n; i++) m[i] = i <= res ? 'add' : 'drop'
    snap({ cells: pc, marks: m, vars: V(q), line: [12, 19], speaker: 'N', mood: 'happy', say: `The range is empty; the last index that fits is res = ${res}, so at most res + 1 = ${res + 1} item(s).` })
  }
  snap({ cells: pc, line: 21, vars: [], speaker: 'N', mood: 'happy', say: `All queries are answered. Answer = [${ans.join(',')}].` })
  return steps
}
