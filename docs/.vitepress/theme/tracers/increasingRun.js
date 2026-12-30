// Leetcode 674 · 最长连续递增序列
// 故事：爬楼梯打卡，一下坡就从头计数。
import { makeRecorder, only, win } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def findLengthOfLCIS(self, nums: List[int]) -> int:
        best = start = 0
        for i in range(len(nums)):
            if i and nums[i] <= nums[i-1]:
                start = i
            best = max(best, i - start + 1)
        return best
`

export function trace({ nums = [] } = {}) {
  const a = (Array.isArray(nums) ? nums : String(nums).split(',')).map(Number)
  if (!a.length || a.length > 12 || a.some((v) => !Number.isInteger(v))) return only([], T('请输入 1 到 12 个整数。', 'Enter 1 to 12 integers.'))
  const { steps, snap } = makeRecorder(a)
  let best = 0
  let start = 0
  snap({ cells: a, vars: [{ name: 'best', value: 0 }], line: 3, speaker: 'K', say: T('start 是当前这段连续上升的起点。', 'start is where the current rising run begins.') })
  for (let i = 0; i < a.length; i++) {
    const broke = i > 0 && a[i] <= a[i - 1]
    if (broke) start = i
    const len = i - start + 1
    const rec = len > best
    best = Math.max(best, len)
    snap({ cells: a, window: win(start, i), left: start, right: i, marks: { [i]: broke ? 'warn' : 'add' }, vars: [{ name: 'best', value: best }], line: broke ? [5, 6, 7] : [5, 7], speaker: 'K', mood: rec ? 'happy' : 'calm', say: broke ? T(`${a[i]} 没有比 ${a[i - 1]} 大，从这里重新开始。`, `${a[i]} is not above ${a[i - 1]}: restart here.`) : T(`到 ${a[i]} 为止连续上升 ${len} 个${rec ? '，刷新纪录' : ''}。`, `The run reaching ${a[i]} has ${len}${rec ? ', a new record' : ''}.`) })
  }
  snap({ cells: a, vars: [{ name: 'best', value: best }], line: 8, speaker: 'K', mood: 'happy', say: T(`最长的一段。答案 = ${best}。`, `The longest run. Answer = ${best}.`) })
  return steps
}
