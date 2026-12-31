// Leetcode 414 · 第三大的数
// 故事：领奖台只有三个位置，来了更高分就把后面的人往下挤。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def thirdMax(self, nums: List[int]) -> int:
        a = b = c = -inf
        for v in nums:
            if v in (a, b, c):
                continue
            if v > a:
                a, b, c = v, a, b
            elif v > b:
                b, c = v, b
            elif v > c:
                c = v
        return a if c == -inf else c
`

export function trace({ nums = '' } = {}) {
  const arr = (Array.isArray(nums) ? nums : String(nums).match(/-?\d+/g) || []).map(Number)
  if (!arr.length || arr.length > 10) return only([], T('请输入 1 到 10 个整数。', 'Enter 1 to 10 integers.'))
  const { steps, snap } = makeRecorder(arr)
  let [a, b, c] = [-Infinity, -Infinity, -Infinity]
  const show = (v) => (v === -Infinity ? '-' : v)
  const S = (o) => snap({ cells: arr, vars: [{ name: 'a', value: show(a) }, { name: 'b', value: show(b) }, { name: 'c', value: show(c) }], ...o })
  S({ line: 3, speaker: 'K', say: T('领奖台 a、b、c 一开始都空着。', 'The podium a, b, c starts empty.') })
  arr.forEach((v, i) => {
    const marks = { [i]: 'probe' }
    if (v === a || v === b || v === c) S({ line: [5, 6], marks: { [i]: 'drop' }, speaker: 'K', say: T(`${v} 已经在台上，重复的不算。`, `${v} is already on the podium: duplicates do not count.`) })
    else if (v > a) {
      ;[a, b, c] = [v, a, b]
      S({ line: [7, 8], marks, speaker: 'K', mood: 'happy', say: T(`${v} 是新冠军，其他人往下挪。`, `${v} takes first place; the others move down.`) })
    } else if (v > b) {
      ;[b, c] = [v, b]
      S({ line: [9, 10], marks, speaker: 'K', say: T(`${v} 排第二。`, `${v} takes second place.`) })
    } else if (v > c) {
      c = v
      S({ line: [11, 12], marks, speaker: 'K', say: T(`${v} 排第三。`, `${v} takes third place.`) })
    } else S({ line: 11, marks, speaker: 'K', say: T(`${v} 上不了台。`, `${v} does not make the podium.`) })
  })
  const res = c === -Infinity ? a : c
  S({ line: 13, speaker: 'K', mood: 'happy', say: c === -Infinity ? T(`不足三个不同的数，取最大。答案 = ${res}。`, `Fewer than three distinct values: take the maximum. Answer = ${res}.`) : T(`第三名就是结果。答案 = ${res}。`, `Third place wins. Answer = ${res}.`) })
  return steps
}
