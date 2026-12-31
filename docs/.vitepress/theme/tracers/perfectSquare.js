// Leetcode 367 · 有效的完全平方数
// 故事：猜边长，面积大了往小猜，小了往大猜。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def isPerfectSquare(self, num: int) -> bool:
        l, r = 1, num
        while l <= r:
            mid = (l + r) // 2
            if mid * mid == num:
                return True
            if mid * mid < num:
                l = mid + 1
            else:
                r = mid - 1
        return False
`

export function trace({ num = 16 } = {}) {
  num = Number(num)
  if (!Number.isInteger(num) || num < 1 || num > 25) return only([], T('请输入 1 到 25 的整数。', 'Enter an integer from 1 to 25.'))
  const cells = Array.from({ length: num }, (_, i) => String(i + 1))
  const { steps, snap } = makeRecorder(cells)
  let l = 1
  let r = num
  const S = (o) => snap({ cells, left: l <= num ? l - 1 : null, right: r >= 1 ? r - 1 : null, window: l <= r ? [l - 1, r - 1] : null, ...o })
  S({ line: 3, speaker: 'K', say: T(`边长在 1 到 ${num} 之间找。`, `Search for the side length between 1 and ${num}.`) })
  while (l <= r) {
    const mid = (l + r) >> 1
    const sq = mid * mid
    const vars = [{ name: 'mid', value: mid }, { name: 'mid²', value: sq }]
    if (sq === num) {
      S({ line: [6, 7], marks: { [mid - 1]: 'add' }, vars, speaker: 'K', mood: 'happy', say: T(`${mid}×${mid} = ${num}。答案 = true。`, `${mid}×${mid} = ${num}. Answer = true.`) })
      return steps
    }
    S({ line: sq < num ? [8, 9] : [10, 11], marks: { [mid - 1]: 'conflict' }, vars, speaker: sq < num ? 'L' : 'R', say: sq < num ? T(`${mid}×${mid} = ${sq}，小了。`, `${mid}×${mid} = ${sq}: too small.`) : T(`${mid}×${mid} = ${sq}，大了。`, `${mid}×${mid} = ${sq}: too big.`) })
    if (sq < num) l = mid + 1
    else r = mid - 1
  }
  S({ line: 12, speaker: 'K', say: T(`范围空了，没有整数边长。答案 = false。`, `The range is empty: no integer side. Answer = false.`) })
  return steps
}
