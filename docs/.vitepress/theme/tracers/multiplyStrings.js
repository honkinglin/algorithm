// Leetcode 43 · 字符串相乘
// 故事：列竖式：第 i 位乘第 j 位，结果固定落在 i+j 和 i+j+1 两个格子里。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def multiply(self, num1: str, num2: str) -> str:
        if num1 == '0' or num2 == '0':
            return '0'
        m, n = len(num1), len(num2)
        res = [0] * (m + n)
        for i in range(m - 1, -1, -1):
            for j in range(n - 1, -1, -1):
                total = int(num1[i]) * int(num2[j]) + res[i + j + 1]
                res[i + j + 1] = total % 10
                res[i + j] += total // 10
        return ''.join(map(str, res)).lstrip('0')
`

export function trace({ num1 = '', num2 = '' } = {}) {
  const a = String(num1)
  const b = String(num2)
  if (![a, b].every((x) => /^(0|[1-9]\d{0,3})$/.test(x))) return only([], T('两个数都是 0 到 9999，没有多余的前导零。', 'Both numbers are 0 to 9999 without leading zeros.'))
  const { steps, snap } = makeRecorder([])
  if (a === '0' || b === '0') {
    snap({ cells: ['0'], line: [3, 4], speaker: 'K', say: T('有一个数是 0，直接返回。答案 = 0。', 'One number is 0, so return at once. Answer = 0.') })
    return steps
  }
  const m = a.length
  const n = b.length
  const res = Array(m + n).fill(0)
  const W = m + n
  const pad = (x) => [...Array(W - x.length).fill('·'), ...x]
  const S = (i, j, marks, o) => snap({ cells: [], table: { cols: res.map((_, k) => k), rows: [{ label: 'num1', cells: pad(a), marks: i === null ? {} : { [W - m + i]: 'probe' } }, { label: 'num2', cells: pad(b), marks: j === null ? {} : { [W - n + j]: 'probe' } }, { label: 'res', cells: res.map(String), marks }] }, ...o })
  S(null, null, {}, { line: [5, 6], speaker: 'K', say: T(`乘积最多 ${m} + ${n} = ${W} 位，先准备 ${W} 个格子。`, `The product has at most ${m} + ${n} = ${W} digits, so prepare ${W} slots.`) })
  for (let i = m - 1; i >= 0; i--) {
    for (let j = n - 1; j >= 0; j--) {
      const old = res[i + j + 1]
      const total = Number(a[i]) * Number(b[j]) + old
      res[i + j + 1] = total % 10
      res[i + j] += Math.floor(total / 10)
      S(i, j, { [i + j + 1]: 'add', [i + j]: 'warn' }, { line: [9, 10, 11], speaker: 'K', say: T(`${a[i]} × ${b[j]} 加上原有的 ${old} 得 ${total}：个位留在第 ${i + j + 1} 格，进位加到第 ${i + j} 格。`, `${a[i]} × ${b[j]} plus the ${old} already there is ${total}: the units stay in slot ${i + j + 1}, the carry goes to slot ${i + j}.`) })
    }
  }
  const out = res.join('').replace(/^0+/, '')
  S(null, null, {}, { line: 12, speaker: 'K', mood: 'happy', say: T(`去掉开头的 0。答案 = ${out}。`, `Strip leading zeros. Answer = ${out}.`) })
  return steps
}
