// (English narration)
// Leetcode 494 · Target Sum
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
  if (!nums.length) return only([], 'Please enter at least one number.')
  if (nums.some((x) => x < 0)) return only([], 'The numbers in nums cannot be negative.')
  if (nums.length > 6) return only([], 'At most 6 numbers.')
  const total = nums.reduce((a, b) => a + b, 0)
  const { steps, snap } = makeRecorder([])
  const p2 = target + total
  if (p2 < 0 || p2 % 2 === 1) {
    snap({ cells: [], vars: [{ name: 'total', value: total }, { name: 'target', value: target }], line: [3, 4, 5, 6], speaker: 'K', mood: 'surprised', say: `The total is ${total}. The sum of the plus part is P = (target + total) / 2 = (${target} + ${total}) / 2, which ${p2 < 0 ? 'is negative' : 'is not an integer'}, so it cannot be made. Answer = 0.` })
    return steps
  }
  const P = p2 / 2
  if (P > 12) return only([], '(target + total) / 2 is at most 12; please use smaller numbers.')
  const n = nums.length
  const f = [Array.from({ length: P + 1 }, (_, j) => (j === 0 ? 1 : 0))]
  const T = (i, marks) => ({ cols: Array.from({ length: P + 1 }, (_, j) => j), rows: f.map((r, k) => ({ label: k === 0 ? 'none chosen' : `first ${k} (+${nums[k - 1]})`, cells: [...r], marks: marks[k] || (k === i ? {} : Object.fromEntries(r.map((v, j) => [j, 'add']))) })) })
  const allAdd = (k) => Object.fromEntries(f[k].map((v, j) => [j, 'add']))
  snap({ cells: [], table: { cols: Array.from({ length: P + 1 }, (_, j) => j), rows: [{ label: 'none chosen', cells: [...f[0]], marks: { 0: 'add' } }] }, vars: [{ name: 'total', value: total }, { name: 'P', value: P }], line: [3, 4, 7, 8, 9], speaker: 'K', say: `The total is ${total}. Let P be the sum of the numbers with a plus sign. Then P - (total - P) = ${target}, so P = (${target} + ${total}) / 2 = ${P}. The question becomes: in how many ways can we pick numbers that sum to ${P} (each number once)? f[i][j] = the number of ways to reach sum j using the first i numbers. With nothing chosen, there is 1 way to reach sum 0.` })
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
    snap({ cells: [], table: { cols: Array.from({ length: P + 1 }, (_, j) => j), rows: f.map((r, k) => ({ label: k === 0 ? 'none chosen' : `first ${k} (+${nums[k - 1]})`, cells: [...r], marks: m[k] })) }, vars: [{ name: 'x', value: x }], line: [10, 11, 12, 13, 14, 15], speaker: 'K', mood: 'happy', say: `Add the number ${x}. For each sum j: skip it and keep the value from the same column of the previous row; take it and use the value ${x} cell${x === 1 ? '' : 's'} to the left in the previous row (yellow cells). Add the two. ${x === 0 ? 'Taking or skipping 0 leaves the sum unchanged, so every cell doubles.' : picked ? `Orange cells are where taking it brought new ways.` : 'No sum in this row gains a new way by taking it yet.'}` })
  }
  const last = {}
  f.forEach((r, k) => { last[k] = allAdd(k) })
  last[n] = { ...allAdd(n), [P]: 'probe' }
  snap({ cells: [], table: { cols: Array.from({ length: P + 1 }, (_, j) => j), rows: f.map((r, k) => ({ label: k === 0 ? 'none chosen' : `first ${k} (+${nums[k - 1]})`, cells: [...r], marks: last[k] })) }, vars: [], line: [16], speaker: 'K', mood: 'happy', say: `The bottom-right cell f[${n}][${P}] is the answer. Answer = ${f[n][P]}.` })
  return steps
}
