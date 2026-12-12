// Leetcode 2389 · 和有限的最长子序列
// 故事：背包限重。想装得多就先拿最轻的：排好序后，前缀和 prefix[i] = 拿前 i+1 件最轻的东西的总重。
// 每个询问（限重）只要二分找「最后一个 ≤ 限重的前缀和」。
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
  if (!nums.length || !queries.length) return only(raw, 'nums 和 queries 都至少要有一个数字。')
  if (nums.length > 8 || queries.length > 4) return only(raw, 'nums 最多 8 个数字，queries 最多 4 个。')
  if (nums.some((v) => v <= 0) || queries.some((v) => v <= 0)) return only(raw, '请输入正整数。')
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

  snap({ cells: raw, line: 3, speaker: 'N', say: `背包里能放的东西重量是 [${nums.join(',')}]。想装得最多件，每次都挑最轻的，所以先从小到大排序。` })
  snap({ cells: sorted.map(String), line: 3, speaker: 'N', say: `排好了：[${sorted.join(',')}]。` })
  snap({ cells: pc, line: [4, 5, 6, 7], speaker: 'N', mood: 'happy', say: `前缀和：prefix[i] 就是「拿最轻的前 i+1 件」的总重量：[${prefix.join(',')}]。它是递增的，可以二分。` })

  for (const q of queries) {
    left = 0
    right = n - 1
    res = -1
    snap({ cells: pc, left, right, ...view(n, left, right), vars: V(q), line: [21, 9, 10, 11], speaker: 'N', say: `限重 ${q}：在前缀和里找「最后一个 ≤ ${q}」的位置。先把 res 设成 -1（一件也拿不了）。` })
    while (left <= right) {
      const mid = Math.floor((left + right) / 2)
      const v = view(n, left, right, mid)
      v.marks[mid] = 'probe'
      if (prefix[mid] <= q) {
        snap({ cells: pc, left, right, ...v, vars: V(q, mid), line: [12, 13, 14, 15, 16], speaker: 'L', say: `翻开下标 ${mid}：前 ${mid + 1} 件重 ${prefix[mid]}，不超过 ${q}，拿得下！先记下 res = ${mid}，再看看能不能拿更多：left = ${mid + 1}。` })
        res = mid
        left = mid + 1
      } else {
        snap({ cells: pc, left, right, ...v, vars: V(q, mid), line: [12, 13, 14, 17, 18], speaker: 'R', say: `翻开下标 ${mid}：前 ${mid + 1} 件重 ${prefix[mid]}，超过 ${q}，拿不下。要少拿一点：right = ${mid - 1}。` })
        right = mid - 1
      }
    }
    ans.push(res + 1)
    const m = {}
    for (let i = 0; i < n; i++) m[i] = i <= res ? 'add' : 'drop'
    snap({ cells: pc, marks: m, vars: V(q), line: [12, 19], speaker: 'N', mood: 'happy', say: `区间空了，最后一个拿得下的下标是 res = ${res}，所以最多拿 res + 1 = ${res + 1} 件。` })
  }
  snap({ cells: pc, line: 21, vars: [], speaker: 'N', mood: 'happy', say: `所有询问都回答完了。答案 = [${ans.join(',')}]。` })
  return steps
}
