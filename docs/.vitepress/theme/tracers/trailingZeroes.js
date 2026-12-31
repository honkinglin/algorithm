// Leetcode 172 · 阶乘后的零
// 故事：每个 0 需要一个 5 配一个 2，2 管够，只用数 5。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def trailingZeroes(self, n: int) -> int:
        count = 0
        while n:
            n //= 5
            count += n
        return count
`

export function trace({ n = 0 } = {}) {
  n = Number(n)
  if (!Number.isInteger(n) || n < 0 || n > 10000) return only([], T('n 取 0 到 10000。', 'Use n from 0 to 10000.'))
  const { steps, snap } = makeRecorder([])
  const total = n
  let count = 0
  let p = 1
  const rows = []
  const table = () => ({ cols: [T('个数', 'how many')], rows: rows.length ? rows.map((r, i) => ({ label: r[0], cells: [r[1]], marks: i === rows.length - 1 ? { 0: 'add' } : {} })) : [{ label: '-', cells: [' '], marks: {} }] })
  const S = (o) => snap({ cells: [], table: table(), vars: [{ name: 'n', value: n }, { name: 'count', value: count }], ...o })
  S({ line: 3, speaker: 'K', say: T(`${total}! 末尾有几个 0，就看因子里能配出几个 10 = 2×5。2 远多于 5，只数 5。`, `Trailing zeros of ${total}! count the pairs 2×5. There are far more 2s than 5s, so count the 5s.`) })
  while (n) {
    n = Math.floor(n / 5)
    p *= 5
    count += n
    rows.push([T(`${p} 的倍数`, `multiples of ${p}`), n])
    S({ line: [5, 6], speaker: 'K', say: n ? T(`1 到 ${total} 里有 ${n} 个 ${p} 的倍数，每个再贡献一个 5。`, `There are ${n} multiples of ${p} up to ${total}, each adding one more 5.`) : T(`没有 ${p} 的倍数了。`, `No multiples of ${p} remain.`) })
  }
  S({ line: 7, speaker: 'K', mood: 'happy', say: T(`5 的个数就是 0 的个数。答案 = ${count}。`, `The number of 5s is the number of zeros. Answer = ${count}.`) })
  return steps
}
