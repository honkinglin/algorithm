// Leetcode 368 · 最大整除子集
// 故事：排好队后，每个数找一个能整除它、链条最长的前辈接上。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def largestDivisibleSubset(self, nums: List[int]) -> List[int]:
        nums.sort()
        n = len(nums)
        ln, prev = [1] * n, [-1] * n
        for i in range(n):
            for j in range(i):
                if nums[i] % nums[j] == 0 and ln[j] + 1 > ln[i]:
                    ln[i], prev[i] = ln[j] + 1, j
        i = ln.index(max(ln))
        res = []
        while i != -1:
            res.append(nums[i])
            i = prev[i]
        return res[::-1]
`

export function trace({ nums = [] } = {}) {
  const a = (Array.isArray(nums) ? nums : String(nums).split(',')).map(Number)
  if (!a.length || a.length > 8 || a.some((v) => !Number.isInteger(v) || v < 1) || new Set(a).size !== a.length) return only([], T('请输入 1 到 8 个互不相同的正整数。', 'Enter 1 to 8 distinct positive integers.'))
  a.sort((x, y) => x - y)
  const n = a.length
  const ln = Array(n).fill(1)
  const prev = Array(n).fill(-1)
  const { steps, snap } = makeRecorder([])
  const table = (marks = {}) => ({ cols: a.map((_, i) => i), rows: [{ label: 'nums', cells: [...a], marks }, { label: 'ln', cells: [...ln], marks }, { label: 'prev', cells: [...prev], marks }] })
  const S = (marks, o) => snap({ cells: [], table: table(marks), ...o })
  S({}, { line: [3, 5], speaker: 'K', say: T('先排序。大数能整除链尾，就能整除链上所有数，所以只需和链尾比。', 'Sort first. If a number is divisible by the end of a chain, it is divisible by everything in it.') })
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < i; j++) if (a[i] % a[j] === 0 && ln[j] + 1 > ln[i]) { ln[i] = ln[j] + 1; prev[i] = j }
    const marks = { [i]: 'add' }
    if (prev[i] >= 0) marks[prev[i]] = 'probe'
    S(marks, { line: [7, 8, 9], speaker: 'K', say: prev[i] >= 0 ? T(`${a[i]} 接在 ${a[prev[i]]} 后面，链长 ${ln[i]}。`, `${a[i]} follows ${a[prev[i]]}; chain length ${ln[i]}.`) : T(`${a[i]} 前面没有能整除它的数，自成一条链。`, `Nothing before ${a[i]} divides it: a chain of its own.`) })
  }
  let i = ln.indexOf(Math.max(...ln))
  const res = []
  const marks = {}
  while (i !== -1) {
    res.push(a[i])
    marks[i] = 'add'
    S({ ...marks }, { line: [12, 13, 14], speaker: 'K', say: T(`沿 prev 往回走，收下 ${a[i]}。`, `Follow prev backwards and take ${a[i]}.`) })
    i = prev[i]
  }
  res.reverse()
  S(marks, { line: 15, speaker: 'K', mood: 'happy', say: T(`最长的整除链。答案 = [${res.join(',')}]。`, `The longest divisibility chain. Answer = [${res.join(',')}].`) })
  return steps
}
