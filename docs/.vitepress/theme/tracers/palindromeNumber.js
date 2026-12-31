// Leetcode 9 · 回文数
// 故事：把后半截数字一位一位搬过去倒着拼，拼到一半就能比较。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def isPalindrome(self, x: int) -> bool:
        if x < 0 or (x % 10 == 0 and x != 0):
            return False
        half = 0
        while x > half:
            half = half * 10 + x % 10
            x //= 10
        return x == half or x == half // 10
`

export function trace({ x = 121 } = {}) {
  x = Number(x)
  if (!Number.isInteger(x) || Math.abs(x) > 99999999) return only([], T('请输入绝对值不超过 8 位的整数。', 'Enter an integer of at most 8 digits.'))
  const cells = String(x).split('')
  const { steps, snap } = makeRecorder(cells)
  let rest = x
  let half = 0
  const marks = {}
  const S = (o) => snap({ cells, marks: { ...marks }, vars: [{ name: 'x', value: rest }, { name: 'half', value: half }], ...o })
  if (x < 0 || (x % 10 === 0 && x !== 0)) {
    S({ line: [3, 4], speaker: 'K', say: x < 0 ? T('负号只在开头，不可能对称。答案 = false。', 'The minus sign is only at the front. Answer = false.') : T('末尾是 0，开头却不能是 0。答案 = false。', 'It ends in 0 but cannot start with 0. Answer = false.') })
    return steps
  }
  S({ line: 5, speaker: 'K', say: T('half 用来接住从右边拆下来的数字。', 'half collects the digits removed from the right.') })
  let i = cells.length - 1
  while (rest > half) {
    const d = rest % 10
    half = half * 10 + d
    rest = Math.floor(rest / 10)
    marks[i--] = 'add'
    S({ line: [6, 7, 8], speaker: 'K', say: T(`拆下 ${d}：x 剩 ${rest}，half 是 ${half}。`, `Take ${d}: x is ${rest}, half is ${half}.`) })
  }
  const ok = rest === half || rest === Math.floor(half / 10)
  S({ line: 9, speaker: 'K', mood: ok ? 'happy' : 'calm', say: T(`拆到一半了，${rest} 和 ${half} 比一比（奇数位时去掉中间那位）。答案 = ${ok}。`, `Halfway: compare ${rest} with ${half} (dropping the middle digit if odd). Answer = ${ok}.`) })
  return steps
}
