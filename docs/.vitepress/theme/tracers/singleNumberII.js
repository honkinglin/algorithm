// Leetcode 137 · 只出现一次的数字 II
// 故事：两盏灯记录每个二进制位出现次数除以 3 的余数。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def singleNumber(self, nums: List[int]) -> int:
        ones = 0
        twos = 0
        for x in nums:
            ones = (ones ^ x) & ~twos
            twos = (twos ^ x) & ~ones
        return ones
`

export function trace({ nums = '' } = {}) {
  const a = (Array.isArray(nums) ? nums : String(nums).match(/\d+/g) || []).map(Number)
  const count = new Map()
  a.forEach((v) => count.set(v, (count.get(v) || 0) + 1))
  const odd = [...count.values()].filter((c) => c !== 3)
  if (!a.length || a.length > 13 || a.some((v) => v > 15) || odd.length !== 1 || odd[0] !== 1) return only([], T('请输入 0 到 15 的整数：一个数出现 1 次，其余都出现 3 次。', 'Enter integers from 0 to 15: one appears once, all others three times.'))
  const { steps, snap } = makeRecorder(a)
  let ones = 0
  let twos = 0
  const bits = (v) => v.toString(2).padStart(4, '0').split('')
  const table = (x) => ({
    cols: ['8', '4', '2', '1'],
    rows: [['x', x], ['ones', ones], ['twos', twos]].map(([label, v]) => ({ label, cells: v === null ? [' ', ' ', ' ', ' '] : bits(v), marks: v === null ? {} : Object.fromEntries(bits(v).map((b, i) => [i, b === '1' ? (label === 'x' ? 'probe' : 'add') : null]).filter((m) => m[1])) })),
  })
  const S = (x, o) => snap({ cells: a, table: table(x), vars: [{ name: 'ones', value: ones }, { name: 'twos', value: twos }], ...o })
  S(null, { line: [3, 4], speaker: 'K', say: T('每一位：出现 1 次记在 ones，2 次记在 twos，第 3 次两边都清零。', 'Per bit: seen once goes to ones, twice to twos, and the third time clears both.') })
  a.forEach((x, i) => {
    ones = (ones ^ x) & ~twos
    S(x, { line: 6, marks: { [i]: 'probe' }, speaker: 'K', say: T(`读到 ${x}：更新 ones（已经在 twos 里的位不能进来），ones = ${ones}。`, `Read ${x}: update ones, keeping out bits already in twos. ones = ${ones}.`) })
    twos = (twos ^ x) & ~ones
    S(x, { line: 7, marks: { [i]: 'probe' }, speaker: 'K', say: T(`再更新 twos（刚进 ones 的位不能进来），twos = ${twos}。`, `Then update twos, keeping out bits just put in ones. twos = ${twos}.`) })
  })
  S(null, { line: 8, speaker: 'K', mood: 'happy', say: T(`三次的都抵消了，ones 里剩下的就是它。答案 = ${ones}。`, `Triples cancel out, and ones holds the survivor. Answer = ${ones}.`) })
  return steps
}
