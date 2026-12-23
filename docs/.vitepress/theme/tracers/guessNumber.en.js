// (English narration)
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
  if (!(n >= 1 && n <= 12)) return only([], 'n must be an integer from 1 to 12.')
  if (!(pick >= 1 && pick <= n)) return only([], `The picked number pick must be from 1 to ${n}.`)
  const cells = Array.from({ length: n }, (_, i) => String(i + 1))
  const { steps, snap } = makeRecorder(cells)
  let left = 1
  let right = n
  // 数字 v 对应格子下标 v - 1
  const V = (mid = null, res = null) => [{ name: 'left', value: left }, { name: 'right', value: right }, ...(mid !== null ? [{ name: 'mid', value: mid }] : []), ...(res !== null ? [{ name: 'res', value: res }] : [])]
  const S = (o) => snap({ ...view(n, left - 1, right - 1, o.mid != null ? o.mid - 1 : null), vars: V(o.mid ?? null, o.res ?? null), ...o })

  S({ line: 3, say: `Setup: a number from 1 to ${n} is hidden. L stands at 1, R at ${n}, every number is possible.` })
  while (left <= right) {
    const mid = Math.floor((left + right) / 2)
    const res = mid > pick ? -1 : mid < pick ? 1 : 0
    const v0 = view(n, left - 1, right - 1, mid - 1)
    if (res === 0) {
      v0.marks[mid - 1] = 'add'
      S({
        line: [4, 5, 6, 7, 8], mid, res, marks: v0.marks, speaker: 'R', mood: 'happy', moodR: 'happy',
        say: `Guess ${mid}: guess returns 0, correct! Answer = ${mid}.`,
      })
      return steps
    }
    v0.marks[mid - 1] = 'probe'
    if (res === 1) {
      S({
        line: [4, 5, 6, 7, 9, 10], mid, res, marks: v0.marks, speaker: 'L',
        say: `Guess ${mid}: guess returns 1, my guess was too small. Rule out ${mid} and everything below: left = ${mid + 1}.`,
      })
      left = mid + 1
    } else {
      S({
        line: [4, 5, 6, 7, 9, 11, 12], mid, res, marks: v0.marks, speaker: 'R',
        say: `Guess ${mid}: guess returns −1, my guess was too big. Rule out ${mid} and everything above: right = ${mid - 1}.`,
      })
      right = mid - 1
    }
  }
  return steps
}
