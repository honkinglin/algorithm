// Leetcode 2529 · 正整数和负整数的最大计数
// 故事：账本按金额从小到大排好，欠款（负数）在左、存款（正数）在右。
// 小L小R只要找两条分界线：第一个 ≥ 0 的位置，和第一个 ≥ 1 的位置。
import { makeRecorder, only } from './_kit.js'
import { checkSorted } from './_bs.js'

export const code = `class Solution:
    def maximumCount(self, nums: List[int]) -> int:
        def lower_bound(nums, target):
            left, right = 0, len(nums)
            while left < right:
                mid = (left + right) // 2
                if nums[mid] < target:
                    left = mid + 1
                else:
                    right = mid
            return left

        neg_count = lower_bound(nums, 0)
        pos_count = len(nums) - lower_bound(nums, 1)
        return max(neg_count, pos_count)
`

export function trace({ nums = [] } = {}) {
  const cells = nums.map(String)
  if (!nums.length) return only(cells, '请输入至少一个数字（从小到大排好序）。')
  const bad = checkSorted(nums)
  if (bad) return only(cells, bad)
  const n = nums.length
  const { steps, snap } = makeRecorder(cells)
  let neg = null
  let pos = null
  let left = 0
  let right = n
  const V = (target, mid = null) => [
    { name: 'target', value: target }, { name: 'left', value: left }, { name: 'right', value: right },
    ...(mid !== null ? [{ name: 'mid', value: mid }] : []),
    ...(neg !== null ? [{ name: 'neg_count', value: neg }] : []),
    ...(pos !== null ? [{ name: 'pos_count', value: pos }] : []),
  ]
  const marksOf = () => { const m = {}; for (let i = 0; i < n; i++) if (i < left || i >= right) m[i] = 'drop'; return m }
  const S = (target, o = {}) => snap({
    left, right, marks: marksOf(), window: right > left ? [left, right - 1] : null, vars: V(target, o.mid ?? null),
    pointers: [{ name: 'L', index: left }, { name: 'R', index: right }, ...(o.mid != null ? [{ name: 'M', index: o.mid }] : [])],
    ...o,
  })

  const search = (target, head, tail) => {
    left = 0
    right = n
    S(target, { line: head, speaker: 'N', say: target === 0 ? '先找「欠款」和「存款」的第一条分界线：第一个 ≥ 0 的位置。小L在最左边，小R在最右边（注意：右边界取 n，区间是左闭右开）。' : '再找第二条分界线：第一个 ≥ 1 的位置，也就是第一个正数。区间重新回到整个数组。' })
    while (left < right) {
      const mid = Math.floor((left + right) / 2)
      const m = marksOf()
      m[mid] = 'probe'
      if (nums[mid] < target) {
        S(target, { mid, marks: m, line: [5, 6, 7, 8], speaker: 'L', say: `翻开下标 ${mid}，是 ${nums[mid]}，比 ${target} 小，分界线还在它右边：left = ${mid + 1}。` })
        left = mid + 1
      } else {
        S(target, { mid, marks: m, line: [5, 6, 7, 9, 10], speaker: 'R', say: `翻开下标 ${mid}，是 ${nums[mid]}，已经 ≥ ${target}，分界线在它这里或更左：right = ${mid}。` })
        right = mid
      }
    }
    return left
  }

  neg = search(0, [13, 3, 4], 13)
  S(0, { line: [5, 11, 13], speaker: 'N', mood: 'happy', say: `小L和小R碰头了，都在下标 ${left}：它左边的 ${left} 个数都小于 0。负数个数 neg_count = ${neg}。` })
  const p = search(1, [14, 3, 4], 14)
  pos = n - p
  S(1, { line: [5, 11, 14], speaker: 'N', mood: 'happy', say: `这次碰头在下标 ${p}：从它开始到末尾都是正数，一共 ${n} - ${p} = ${pos} 个。pos_count = ${pos}。` })
  const m = {}
  for (let i = 0; i < n; i++) if (nums[i] < 0) m[i] = 'warn'; else if (nums[i] > 0) m[i] = 'add'
  const ans = Math.max(neg, pos)
  snap({
    marks: m, vars: V(1), line: 15, speaker: 'N', mood: 'happy',
    say: `负数 ${neg} 个，正数 ${pos} 个（0 两边都不算）。取大的。答案 = ${ans}。`,
  })
  return steps
}
