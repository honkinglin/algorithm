// Leetcode 377 · 组合总和 Ⅳ
// 故事：凑出 i 的方法数 = 把每个数当作「最后一个」放进去，前面凑出 i - 它 的方法数加起来。
import { makeRecorder, only } from './_kit.js'

export const code = `class Solution:
    def combinationSum4(self, nums, target):
        dp = [0] * (target + 1)
        dp[0] = 1
        for i in range(1, target + 1):
            for num in nums:
                if i >= num:
                    dp[i] += dp[i - num]
        return dp[target]
`

export function trace({ nums = [], target = 0 } = {}) {
  if (!nums.length) return only([], '请输入至少一个数。')
  if (nums.some((x) => x < 1) || new Set(nums).size !== nums.length) return only([], 'nums 里的数要大于 0 且互不相同。')
  if (!Number.isInteger(target) || target < 1) return only([], 'target 要大于等于 1。')
  if (target > 12) return only([], 'target 最多 12。')
  const dp = Array(target + 1).fill('')
  dp[0] = 1
  const { steps, snap } = makeRecorder([])
  const T = (marks, notes) => ({ cols: Array.from({ length: target + 1 }, (_, i) => i), rows: [{ label: 'dp', cells: [...dp], marks, notes }] })
  const done = { 0: 'add' }
  snap({ cells: [], table: T(done, {}), vars: [], line: [3, 4], speaker: 'K', say: `dp[i] 表示「凑出和 i 的组合个数（顺序不同算不同）」。凑出 0 只有一种办法：什么都不选，dp[0] = 1。` })
  for (let i = 1; i <= target; i++) {
    let total = 0
    const marks = { ...done, [i]: 'probe' }
    const notes = {}
    const parts = []
    for (const x of nums) {
      if (i < x) { parts.push(`${x} 太大放不下`); continue }
      marks[i - x] = 'warn'
      notes[i - x] = `最后放${x}`
      total += dp[i - x]
      parts.push(`最后放 ${x}：dp[${i - x}] = ${dp[i - x]}`)
    }
    dp[i] = total
    snap({ cells: [], table: T(marks, notes), vars: [{ name: 'i', value: i }], line: [5, 6, 7, 8], speaker: 'K', mood: 'happy', say: `凑 ${i}：${parts.join('；')}。加起来 dp[${i}] = ${total}。` })
    done[i] = 'add'
  }
  snap({ cells: [], table: T({ ...done }, {}), vars: [], line: [9], speaker: 'K', mood: 'happy', say: `dp[${target}] 就是答案。答案 = ${dp[target]}。` })
  return steps
}
