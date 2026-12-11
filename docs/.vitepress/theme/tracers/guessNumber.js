// Leetcode 374 · 猜数字大小
// 故事：猜数字游戏。对方在 1 到 n 里选了一个数，每次猜正中间，对方只说「大了」「小了」「对了」，
// 一半的数字就能直接排除。
import { makeRecorder, only } from './_kit.js'
import { view } from './_bs.js'

export const code = `class Solution:
    def guessNumber(self, n: int) -> int:
        left, right = 1, n
        while left <= right:
            mid = (left + right) // 2
            res = guess(mid)
            if res == 0:
                return mid
            elif res == 1:
                left = mid + 1
            else:
                right = mid - 1
`

export function trace({ n = 10, pick = 1 } = {}) {
  if (!(n >= 1 && n <= 12)) return only([], 'n 请填 1 到 12 之间的整数。')
  if (!(pick >= 1 && pick <= n)) return only([], `对方选的数 pick 要在 1 到 ${n} 之间。`)
  const cells = Array.from({ length: n }, (_, i) => String(i + 1))
  const { steps, snap } = makeRecorder(cells)
  let left = 1
  let right = n
  // 数字 v 对应格子下标 v - 1
  const V = (mid = null, res = null) => [{ name: 'left', value: left }, { name: 'right', value: right }, ...(mid !== null ? [{ name: 'mid', value: mid }] : []), ...(res !== null ? [{ name: 'res', value: res }] : [])]
  const S = (o) => snap({ ...view(n, left - 1, right - 1, o.mid != null ? o.mid - 1 : null), vars: V(o.mid ?? null, o.res ?? null), ...o })

  S({ line: 3, say: `准备：对方在 1 到 ${n} 里藏了一个数。小L站在 1，小R站在 ${n}，每个数都有可能。` })
  while (left <= right) {
    const mid = Math.floor((left + right) / 2)
    const res = mid > pick ? -1 : mid < pick ? 1 : 0
    const v0 = view(n, left - 1, right - 1, mid - 1)
    if (res === 0) {
      v0.marks[mid - 1] = 'add'
      S({
        line: [4, 5, 6, 7, 8], mid, res, marks: v0.marks, speaker: 'R', mood: 'happy', moodR: 'happy',
        say: `猜 ${mid}：guess 返回 0，对了！答案 = ${mid}。`,
      })
      return steps
    }
    v0.marks[mid - 1] = 'probe'
    if (res === 1) {
      S({
        line: [4, 5, 6, 7, 9, 10], mid, res, marks: v0.marks, speaker: 'L',
        say: `猜 ${mid}：guess 返回 1，说明我猜小了。${mid} 和比它小的都排除：left = ${mid + 1}。`,
      })
      left = mid + 1
    } else {
      S({
        line: [4, 5, 6, 7, 9, 11, 12], mid, res, marks: v0.marks, speaker: 'R',
        say: `猜 ${mid}：guess 返回 −1，说明我猜大了。${mid} 和比它大的都排除：right = ${mid - 1}。`,
      })
      right = mid - 1
    }
  }
  return steps
}
