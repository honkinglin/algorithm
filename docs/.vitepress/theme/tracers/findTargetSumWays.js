// Leetcode 494 · 目标和
// 故事：加号的数之和 P 满足 2P - 总和 = target，所以只要数「有多少种选法，让选出的数之和等于 P」——0-1 背包。
import { makeRecorder, only } from './_kit.js'

export const code = `class Solution:
    def findTargetSumWays(self, nums: List[int], target: int) -> int:
        total = sum(nums)
        target += total
        if target < 0 or target % 2 == 1:
            return 0
        target //= 2
        n = len(nums)
        f = [[0] * (target + 1) for _ in range(n + 1)]
        f[0][0] = 1
        for i, x in enumerate(nums):
            for j in range(target + 1):
                if j < x:
                    f[i + 1][j] = f[i][j]
                else:
                    f[i + 1][j] = f[i][j] + f[i][j - x]
        return f[n][target]
`

export function trace({ nums = [], target = 0 } = {}) {
  if (!nums.length) return only([], '请输入至少一个数。')
  if (nums.some((x) => x < 0)) return only([], 'nums 里的数不能是负数。')
  if (nums.length > 6) return only([], '最多 6 个数。')
  const total = nums.reduce((a, b) => a + b, 0)
  const { steps, snap } = makeRecorder([])
  const p2 = target + total
  if (p2 < 0 || p2 % 2 === 1) {
    snap({ cells: [], vars: [{ name: 'total', value: total }, { name: 'target', value: target }], line: [3, 4, 5, 6], speaker: 'K', mood: 'surprised', say: `总和是 ${total}。加号那部分之和 P = (target + 总和) / 2 = (${target} + ${total}) / 2，${p2 < 0 ? '是负数' : '不是整数'}，凑不出。答案 = 0。` })
    return steps
  }
  const P = p2 / 2
  if (P > 12) return only([], '(target + 总和) / 2 最多 12，请换小一点的数。')
  const n = nums.length
  const f = [Array.from({ length: P + 1 }, (_, j) => (j === 0 ? 1 : 0))]
  const T = (i, marks) => ({ cols: Array.from({ length: P + 1 }, (_, j) => j), rows: f.map((r, k) => ({ label: k === 0 ? '一个都不选' : `前${k}个(+${nums[k - 1]})`, cells: [...r], marks: marks[k] || (k === i ? {} : Object.fromEntries(r.map((v, j) => [j, 'add']))) })) })
  const allAdd = (k) => Object.fromEntries(f[k].map((v, j) => [j, 'add']))
  snap({ cells: [], table: { cols: Array.from({ length: P + 1 }, (_, j) => j), rows: [{ label: '一个都不选', cells: [...f[0]], marks: { 0: 'add' } }] }, vars: [{ name: 'total', value: total }, { name: 'P', value: P }], line: [3, 4, 7, 8, 9], speaker: 'K', say: `总和 ${total}。设加号的数之和为 P，则 P - (总和 - P) = ${target}，得 P = (${target} + ${total}) / 2 = ${P}。问题变成：这些数里，有多少种选法让和等于 ${P}（每个数只能选一次）？f[i][j] = 前 i 个数中，和为 j 的选法数。一个都不选时，和为 0 有 1 种。` })
  for (let i = 0; i < n; i++) {
    const x = nums[i]
    const prev = f[i]
    const row = prev.map((v, j) => (j < x ? v : v + prev[j - x]))
    f.push(row)
    const marks = {}
    for (let k = 0; k <= i; k++) marks[k] = {}
    marks[i] = {}
    const prevMarks = {}
    const curMarks = {}
    row.forEach((v, j) => {
      curMarks[j] = j >= x && prev[j - x] > 0 ? 'probe' : 'add'
      if (j >= x && prev[j - x] > 0) prevMarks[j - x] = 'warn'
    })
    const m = {}
    for (let k = 0; k < i; k++) m[k] = allAdd(k)
    m[i] = { ...allAdd(i), ...prevMarks }
    m[i + 1] = curMarks
    const picked = Object.keys(prevMarks).length
    snap({ cells: [], table: { cols: Array.from({ length: P + 1 }, (_, j) => j), rows: f.map((r, k) => ({ label: k === 0 ? '一个都不选' : `前${k}个(+${nums[k - 1]})`, cells: [...r], marks: m[k] })) }, vars: [{ name: 'x', value: x }], line: [10, 11, 12, 13, 14, 15], speaker: 'K', mood: 'happy', say: `加入数 ${x}。每个和 j：不选它，沿用上一行同一列；选它，就是上一行往左 ${x} 格的值（黄色格）。两者相加。${x === 0 ? '0 选不选和都不变，所以每格都翻倍。' : picked ? `橙色格是「选它」带来了新方法的位置。` : '这一行还没有任何和能靠选它得到新方法。'}` })
  }
  const last = {}
  f.forEach((r, k) => { last[k] = allAdd(k) })
  last[n] = { ...allAdd(n), [P]: 'probe' }
  snap({ cells: [], table: { cols: Array.from({ length: P + 1 }, (_, j) => j), rows: f.map((r, k) => ({ label: k === 0 ? '一个都不选' : `前${k}个(+${nums[k - 1]})`, cells: [...r], marks: last[k] })) }, vars: [], line: [16], speaker: 'K', mood: 'happy', say: `右下角 f[${n}][${P}] 就是答案。答案 = ${f[n][P]}。` })
  return steps
}
