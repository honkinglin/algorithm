// Leetcode 213 · 打家劫舍 II
// 故事：房子围成一圈，第一间和最后一间是邻居。拆成两条直街，各算一遍取大。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def rob(self, nums: List[int]) -> int:
        def line(houses):
            prev = cur = 0
            for x in houses:
                prev, cur = cur, max(cur, prev + x)
            return cur
        if len(nums) == 1:
            return nums[0]
        return max(line(nums[1:]), line(nums[:-1]))
`

export function trace({ nums = [] } = {}) {
  if (!nums.length || nums.length > 9 || nums.some((x) => x < 0)) return only([], T('请输入 1 到 9 个非负整数。', 'Enter 1 to 9 non-negative integers.'))
  const n = nums.length
  const { steps, snap } = makeRecorder([])
  const dp = [Array(n).fill(''), Array(n).fill('')]
  const S = (row, i, o) => snap({
    cells: [],
    vars: [],
    table: {
      rows: [
        { label: T('金额', 'money'), cells: [...nums], marks: i === null ? {} : { [i]: 'probe' } },
        { label: T('去掉首间', 'no first'), cells: dp[0].map((v, k) => (k === 0 && n > 1 ? '×' : v)), marks: row === 0 && i !== null ? { [i]: 'add' } : {} },
        { label: T('去掉末间', 'no last'), cells: dp[1].map((v, k) => (k === n - 1 && n > 1 ? '×' : v)), marks: row === 1 && i !== null ? { [i]: 'add' } : {} },
      ],
    },
    ...o,
  })
  S(0, null, { line: [3, 8], speaker: 'K', say: T('首尾相邻，不能同时偷。所以要么不考虑第一间，要么不考虑最后一间。', 'The first and last houses are neighbours. So either ignore the first or ignore the last.') })
  if (n === 1) {
    S(0, 0, { line: [8, 9], speaker: 'K', mood: 'happy', say: T(`只有一间，直接偷。答案 = ${nums[0]}。`, `There is only one house: take it. Answer = ${nums[0]}.`) })
    return steps
  }
  const run = (row, from, to) => {
    let prev = 0
    let cur = 0
    for (let i = from; i < to; i++) {
      const x = nums[i]
      const take = prev + x
      const next = Math.max(cur, take)
      dp[row][i] = next
      S(row, i, { line: [5, 6], speaker: 'K', say: T(`第 ${i} 间：不偷是 ${cur}，偷是 ${prev} + ${x} = ${take}，取 ${next}。`, `House ${i}: skipping gives ${cur}, robbing gives ${prev} + ${x} = ${take}, keep ${next}.`) })
      prev = cur
      cur = next
    }
    return cur
  }
  const a = run(0, 1, n)
  const b = run(1, 0, n - 1)
  S(0, null, { line: 10, speaker: 'K', mood: 'happy', say: T(`两条直街分别最多 ${a} 和 ${b}。答案 = ${Math.max(a, b)}。`, `The two straight streets give ${a} and ${b}. Answer = ${Math.max(a, b)}.`) })
  return steps
}
