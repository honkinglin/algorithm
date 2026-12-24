// Leetcode 233 · 数字 1 的个数
// 故事：像里程表一样逐位数：看看某一位上出现过多少次 1。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def countDigitOne(self, n: int) -> int:
        count, p = 0, 1
        while p <= n:
            high, cur, low = n // (p * 10), n // p % 10, n % p
            count += high * p
            if cur > 1:
                count += p
            elif cur == 1:
                count += low + 1
            p *= 10
        return count
`

export function trace({ n = 0 } = {}) {
  if (!Number.isInteger(n) || n < 0 || n > 999999999) return only([], T('请输入 0 到 999999999 之间的整数。', 'Enter an integer between 0 and 999999999.'))
  const cells = String(n).split('')
  const { steps, snap } = makeRecorder(cells)
  let count = 0
  const S = (i, o) => snap({ right: i, marks: i === null ? {} : { [i]: 'probe' }, vars: [{ name: 'count', value: count }], ...o })
  S(null, { line: 3, speaker: 'K', say: T(`要数 0 到 ${n} 里一共写了多少个 1。一位一位地算：个位出现几次、十位出现几次……`, `Count every 1 written from 0 to ${n}. Work one position at a time: ones, then tens, and so on.`) })
  let at = cells.length - 1
  for (let p = 1; p <= n; p *= 10) {
    const high = Math.floor(n / (p * 10))
    const cur = Math.floor(n / p) % 10
    const low = n % p
    const add = high * p + (cur > 1 ? p : cur === 1 ? low + 1 : 0)
    count += add
    const extra = cur > 1 ? T(`当前位是 ${cur}（大于 1），再加完整的 ${p} 次`, `the digit is ${cur} (above 1), so add a full ${p}`) : cur === 1 ? T(`当前位正好是 1，再加 ${low} + 1 次`, `the digit is exactly 1, so add ${low} + 1`) : T('当前位是 0，不再加', 'the digit is 0, so nothing more')
    S(at, { line: cur > 1 ? [5, 6, 7, 8] : cur === 1 ? [5, 6, 9, 10] : [5, 6], speaker: 'K', say: T(`权值 ${p} 的这一位：高位 ${high} 轮完整周期给 ${high * p} 次；${extra}。这一位共 ${add} 次。`, `Position with weight ${p}: ${high} full cycles give ${high * p}; ${extra}. ${add} at this position.`) })
    at--
  }
  S(null, { line: 12, speaker: 'K', mood: 'happy', say: T(`每一位加起来。答案 = ${count}。`, `Add every position. Answer = ${count}.`) })
  return steps
}
