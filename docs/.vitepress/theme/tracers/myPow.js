// Leetcode 50 · Pow(x, n)
// 故事：不用一个一个乘：底数不断翻倍（平方），指数不断减半，需要时才收进答案。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def myPow(self, x: float, n: int) -> float:
        if n < 0:
            x, n = 1 / x, -n
        res = 1
        while n:
            if n & 1:
                res *= x
            x *= x
            n >>= 1
        return res
`

const show = (v) => String(Number(v.toPrecision(10)))

export function trace({ x = 2, n = 0 } = {}) {
  let base = Number(x)
  if (String(x).trim() === '' || !Number.isFinite(base) || Math.abs(base) > 10 || !Number.isInteger(n) || Math.abs(n) > 30 || (base === 0 && n < 0)) return only([], T('x 在 -10 到 10 之间，n 是 -30 到 30 的整数（x 为 0 时 n 不能是负数）。', 'x is between -10 and 10 and n is an integer from -30 to 30 (no negative n when x is 0).'))
  const { steps, snap } = makeRecorder([])
  let e = Math.abs(n)
  const bits = e.toString(2).split('').reverse()
  let res = 1
  let k = 0
  const S = (o) => snap({ cells: bits, marks: k < bits.length ? { [k]: 'probe' } : {}, vars: [{ name: 'x', value: show(base) }, { name: 'n', value: e }, { name: 'res', value: show(res) }], ...o })
  S({ line: [5], speaker: 'K', say: T(`格子是指数 ${e} 的二进制，从最低位开始读。`, `The cells are the exponent ${e} in binary, read from the lowest bit.`) })
  if (n < 0) {
    base = 1 / base
    S({ line: [3, 4], speaker: 'K', say: T(`指数是负数：底数取倒数 ${show(base)}，指数变正。`, `Negative exponent: invert the base to ${show(base)} and make it positive.`) })
  }
  while (e) {
    const take = e % 2 === 1
    if (take) res *= base
    S({ line: take ? [7, 8] : [7], speaker: 'K', say: take ? T(`这一位是 1，把当前的 x 乘进答案，res = ${show(res)}。`, `This bit is 1, so multiply x into the answer: res = ${show(res)}.`) : T('这一位是 0，答案不变。', 'This bit is 0, so the answer stays.') })
    base *= base
    e = Math.floor(e / 2)
    k++
    if (e) S({ line: [9, 10], speaker: 'K', say: T(`x 平方成 ${show(base)}，指数减半成 ${e}。`, `Square x to ${show(base)} and halve the exponent to ${e}.`) })
  }
  S({ line: 11, speaker: 'K', mood: 'happy', say: T(`指数用完了。答案 = ${show(res)}。`, `The exponent is used up. Answer = ${show(res)}.`) })
  return steps
}
