// Leetcode 713 · 乘积小于 K 的子数组
// 故事：格子里的数字是珠子的"倍率"，手链总倍率 = 所有珠子相乘，必须 < k。
// 这次不是找最长，而是数一数一共有多少条合法手链。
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
  if (!cells.length) return only(cells, '请输入至少一个数字。')
  if (nums.some((v) => v <= 0)) return only(cells, '这题的 nums 都是正整数。')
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
    S({ line: [3, 4], say: `k = ${k}，而每颗珠子倍率至少是 1，乘积不可能 < ${k}，答案 = 0。` })
    return steps
  }
  S({ line: [5, 6], say: `准备：手链是空的，总倍率 prod = 1，计数 ans = 0。` })

  for (let right = 0; right < nums.length; right++) {
    const x = nums[right]
    prod *= x
    let shrunk = false

    if (prod >= k) {
      shrunk = true
      S({
        right, line: [7, 8, 9], window: win(left, right), marks: { [right]: 'conflict' },
        speaker: 'R', mood: 'surprised', moodR: 'surprised',
        say: `小R 串上 ${x}，总倍率 ${prod}，≥ ${k} 了！小L 从尾巴拆。`,
      })
      while (prod >= k) {
        const out = nums[left]
        prod /= out
        left++
        S({
          right, line: [10, 11], window: win(left, right), marks: { [left - 1]: 'drop' },
          speaker: 'L', mood: prod < k ? 'happy' : 'calm', moodL: prod < k ? 'happy' : 'calm',
          say: `小L 拆下 ${out}，总倍率 ${prod}。${prod < k ? '合法了！' : '还是太大，继续拆。'}`,
        })
      }
    }

    // 以 right 结尾的合法手链：起点可以是 left, left+1, ..., right
    const add = right - left + 1
    ans += add
    const list = []
    for (let l = left; l <= right; l++) list.push(arr(nums.slice(l, right + 1)))
    const shown = list.length <= 4 ? list.join('、') : `${list.slice(0, 3).join('、')} …`
    S({
      right, line: shrunk ? [12] : [7, 8, 12], window: win(left, right),
      marks: add ? { [right]: 'add' } : { [right]: 'drop' },
      speaker: 'R', mood: add ? 'happy' : 'calm', moodR: add ? 'happy' : 'calm',
      say: add
        ? `${shrunk ? '' : `小R 串上 ${x}，总倍率 ${prod} < ${k}。`}以小R 这颗为结尾的合法手链有 ${add} 条：${shown}。累计 ans = ${ans}。`
        : `连 ${x} 自己都 ≥ ${k}，以它结尾的合法手链 0 条。累计 ans = ${ans}。`,
    })
  }

  S({ line: 13, say: `走完了！每颗珠子当一次结尾，把条数加起来，答案 = ${ans}。` })
  return steps
}
