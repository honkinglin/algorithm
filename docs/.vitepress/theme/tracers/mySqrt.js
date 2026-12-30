// Leetcode 69 · x 的平方根
// 故事：猜数游戏，猜大了往左缩，没猜大就记下来再往右试。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def mySqrt(self, x: int) -> int:
        l, r = 0, x
        ans = 0
        while l <= r:
            mid = (l + r) // 2
            if mid * mid <= x:
                ans = mid
                l = mid + 1
            else:
                r = mid - 1
        return ans
`

export function trace({ x = 0 } = {}) {
  x = Number(x)
  if (!Number.isInteger(x) || x < 0 || x > 999999) return only([], T('请输入 0 到 999999 的整数。', 'Enter an integer from 0 to 999999.'))
  const { steps, snap } = makeRecorder([])
  let l = 0
  let r = x
  let ans = 0
  const S = (mid, o) => snap({ cells: [], table: { cols: ['l', 'mid', 'r', 'mid²'], rows: [{ label: T('范围', 'range'), cells: [l, mid ?? '·', r, mid === null ? '·' : mid * mid], marks: mid === null ? {} : { 1: 'probe', 3: mid * mid <= x ? 'add' : 'drop' } }] }, vars: [{ name: 'x', value: x }, { name: 'ans', value: ans }], ...o })
  S(null, { line: [3, 4], speaker: 'K', say: T(`要找平方不超过 ${x} 的最大整数。答案在 0 到 ${x} 之间。`, `We want the largest integer whose square is at most ${x}. It lies between 0 and ${x}.`) })
  while (l <= r) {
    const mid = Math.floor((l + r) / 2)
    const ok = mid * mid <= x
    S(mid, { line: ok ? [6, 7, 8, 9] : [6, 7, 11], speaker: 'K', mood: ok ? 'happy' : 'calm', say: ok ? T(`${mid}² = ${mid * mid} 不超过 ${x}：记下 ${mid}，往右找更大的。`, `${mid}² = ${mid * mid} is within ${x}: record ${mid} and try larger.`) : T(`${mid}² = ${mid * mid} 超过 ${x}：太大了，往左找。`, `${mid}² = ${mid * mid} exceeds ${x}: too big, go left.`) })
    if (ok) { ans = mid; l = mid + 1 } else r = mid - 1
  }
  S(null, { line: 12, speaker: 'K', mood: 'happy', say: T(`范围空了，最后记下的就是结果。答案 = ${ans}。`, `The range is empty; the last recorded value wins. Answer = ${ans}.`) })
  return steps
}
