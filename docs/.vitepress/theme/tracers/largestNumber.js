// Leetcode 179 · 最大数
// 故事：数字牌排队，相邻两张牌比一比谁放前面拼出来更大。
import { makeRecorder, only, win } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def largestNumber(self, nums: List[int]) -> str:
        a = list(map(str, nums))
        for i in range(1, len(a)):
            j = i
            while j > 0 and a[j-1] + a[j] < a[j] + a[j-1]:
                a[j-1], a[j] = a[j], a[j-1]
                j -= 1
        return '0' if a[0] == '0' else ''.join(a)
`

export function trace({ nums = [] } = {}) {
  const list = (Array.isArray(nums) ? nums : String(nums).split(',')).map(Number)
  if (!list.length || list.length > 6 || list.some((v) => !Number.isInteger(v) || v < 0 || v > 999)) return only([], T('请输入 1 到 6 个 0 到 999 的整数。', 'Enter 1 to 6 integers from 0 to 999.'))
  const a = list.map(String)
  const { steps, snap } = makeRecorder(a)
  const S = (o) => snap({ cells: [...a], ...o })
  S({ line: 3, speaker: 'K', say: T('把数字当字符串。相邻两个 x、y，比较拼接结果 x+y 和 y+x，大的那种顺序留下。', 'Treat numbers as strings. For neighbors x and y, compare x+y with y+x and keep the larger order.') })
  for (let i = 1; i < a.length; i++) {
    let j = i
    while (j > 0) {
      const x = a[j - 1]
      const y = a[j]
      const swap = x + y < y + x
      if (swap) { a[j - 1] = y; a[j] = x }
      S({ window: win(0, i), marks: { [j - 1]: swap ? 'add' : 'probe', [j]: swap ? 'add' : 'probe' }, line: swap ? [6, 7] : 6, speaker: 'K', mood: swap ? 'happy' : 'calm', say: swap ? T(`${x}+${y}=${x + y} 小于 ${y}+${x}=${y + x}，交换。`, `${x}+${y}=${x + y} is less than ${y}+${x}=${y + x}: swap.`) : T(`${x}+${y}=${x + y} 不小于 ${y}+${x}=${y + x}，不用动。`, `${x}+${y}=${x + y} is not less than ${y}+${x}=${y + x}: stay.`) })
      if (!swap) break
      j--
    }
  }
  const zero = a[0] === '0'
  S({ line: 9, speaker: 'K', mood: 'happy', say: T(`${zero ? '最大的牌是 0，说明全是 0，只写一个 0。' : '顺序排好，依次拼起来。'}答案 = ${zero ? '0' : a.join('')}。`, `${zero ? 'The first card is 0, so all are zero: write a single 0.' : 'The order is final, join them.'} Answer = ${zero ? '0' : a.join('')}.`) })
  return steps
}
