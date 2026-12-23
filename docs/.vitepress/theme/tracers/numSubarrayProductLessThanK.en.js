// (English narration)
import { makeRecorder, win, only, arr } from './_kit.js'

export const code = `class Solution:
    def numSubarrayProductLessThanK(self, nums: List[int], k: int) -> int:
        if k <= 1:
            return 0
        left = ans = 0
        prod = 1
        for right, x in enumerate(nums):
            prod *= x
            while prod >= k:
                prod //= nums[left]
                left += 1
            ans += right - left + 1
        return ans
`

export function trace({ nums = [], k = 0 } = {}) {
  const cells = nums.map(String)
  if (!cells.length) return only(cells, 'Enter at least one number.')
  if (nums.some((v) => v <= 0)) return only(cells, 'nums in this problem are all positive integers.')
  const { steps, snap } = makeRecorder(cells)
  let left = 0
  let ans = 0
  let prod = 1

  const S = (o) =>
    snap({
      left,
      vars: [
        { name: 'prod', value: `${prod} / k=${k}` },
        { name: 'left', value: left },
        { name: 'right', value: o.right ?? '—' },
        { name: 'ans', value: ans },
      ],
      ...o,
    })

  if (k <= 1) {
    S({ line: [3, 4], say: `k = ${k}, but every bead multiplies by at least 1, so no product can be < ${k}. Answer = 0.` })
    return steps
  }
  S({ line: [5, 6], say: `Setup: the bracelet is empty, product prod = 1, count ans = 0.` })

  for (let right = 0; right < nums.length; right++) {
    const x = nums[right]
    prod *= x
    let shrunk = false

    if (prod >= k) {
      shrunk = true
      S({
        right, line: [7, 8, 9], window: win(left, right), marks: { [right]: 'conflict' },
        speaker: 'R', mood: 'surprised', moodR: 'surprised',
        say: `R threads ${x}, product ${prod}, ≥ ${k}! L removes from the tail.`,
      })
      while (prod >= k) {
        const out = nums[left]
        prod /= out
        left++
        S({
          right, line: [10, 11], window: win(left, right), marks: { [left - 1]: 'drop' },
          speaker: 'L', mood: prod < k ? 'happy' : 'calm', moodL: prod < k ? 'happy' : 'calm',
          say: `L removes ${out}, product ${prod}. ${prod < k ? 'Valid now!' : 'Still too big, keep removing.'}`,
        })
      }
    }

    // 以 right 结尾的合法手链：起点可以是 left, left+1, ..., right
    const add = right - left + 1
    ans += add
    const list = []
    for (let l = left; l <= right; l++) list.push(arr(nums.slice(l, right + 1)))
    const shown = list.length <= 4 ? list.join(', ') : `${list.slice(0, 3).join(', ')} ...`
    S({
      right, line: shrunk ? [12] : [7, 8, 12], window: win(left, right),
      marks: add ? { [right]: 'add' } : { [right]: 'drop' },
      speaker: 'R', mood: add ? 'happy' : 'calm', moodR: add ? 'happy' : 'calm',
      say: add
        ? `${shrunk ? '' : `R threads ${x}, product ${prod} < ${k}. `}Valid bracelets ending at R: ${add}: ${shown}. ans = ${ans} so far.`
        : `${x} alone is ≥ ${k}, so no valid bracelet ends here. ans = ${ans} so far.`,
    })
  }

  S({ line: 13, say: `Done! Each bead is the end once and the counts are added up. Answer = ${ans}.` })
  return steps
}
