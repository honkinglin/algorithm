// Leetcode 191 · 位 1 的个数
// 故事：n & (n-1) 每次正好吹灭最右边的一盏灯。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def hammingWeight(self, n: int) -> int:
        count = 0
        while n:
            n &= n - 1
            count += 1
        return count
`

export function trace({ n = 11 } = {}) {
  n = Number(n)
  if (!Number.isInteger(n) || n < 0 || n > 1023) return only([], T('请输入 0 到 1023 的整数。', 'Enter an integer from 0 to 1023.'))
  const width = n.toString(2).length
  const bits = (v) => v.toString(2).padStart(width, '0').split('')
  const { steps, snap } = makeRecorder(bits(n))
  let count = 0
  const S = (o) => snap({ cells: bits(n), vars: [{ name: 'n', value: n }, { name: 'count', value: count }], ...o })
  S({ line: 3, speaker: 'K', say: T(`${n} 的二进制。每个 1 是一盏亮着的灯。`, `The bits of ${n}. Each 1 is a lit lamp.`) })
  while (n) {
    const next = n & (n - 1)
    const at = width - 1 - Math.log2(n - next)
    S({ line: 4, marks: { [at]: 'probe' }, speaker: 'K', say: T(`最右边的 1 在第 ${at} 格。`, `The rightmost 1 is in box ${at}.`) })
    n = next
    count++
    S({ line: [5, 6], marks: { [at]: 'conflict' }, speaker: 'K', say: T(`n & (n-1) 把它灭掉，数到 ${count}。`, `n & (n-1) turns it off: count is ${count}.`) })
  }
  S({ line: 7, speaker: 'K', mood: 'happy', say: T(`灯全灭了。答案 = ${count}。`, `All lamps are off. Answer = ${count}.`) })
  return steps
}
