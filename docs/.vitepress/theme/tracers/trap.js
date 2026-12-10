// Leetcode 42 · 接雨水
// 故事：下雨了。每根柱子上方能接多少水，取决于它左右两边"最高的墙"里较矮的那一个。
// 小L、小R 从两头往中间走，谁那边的墙矮，就先结算谁。
import { makeRecorder, only } from './_kit.js'

export const code = `class Solution:
    def trap(self, height: List[int]) -> int:
        left, right = 0, len(height) - 1
        left_max = right_max = 0
        ans = 0
        while left <= right:
            left_max = max(left_max, height[left])
            right_max = max(right_max, height[right])
            if left_max < right_max:
                ans += left_max - height[left]
                left += 1
            else:
                ans += right_max - height[right]
                right -= 1
        return ans
`

export function trace({ height = [] } = {}) {
  const cells = height.map(String)
  if (!height.length) return only(cells, '请输入至少一根柱子。')
  if (height.some((h) => h < 0)) return only(cells, '柱子高度不能是负数。')
  const n = height.length
  const { steps, snap } = makeRecorder(cells)
  let left = 0
  let right = n - 1
  let lm = 0
  let rm = 0
  let ans = 0
  const water = Array(n).fill(null) // null = 还没结算

  const done = () => {
    const m = {}
    water.forEach((w, i) => { if (w !== null) m[i] = w > 0 ? 'add' : 'drop' })
    return m
  }
  const S = (o) =>
    snap({
      left: left <= right ? left : null,
      right: left <= right ? right : null,
      vars: [
        { name: 'left_max', value: lm },
        { name: 'right_max', value: rm },
        { name: 'ans', value: ans },
      ],
      ...o,
    })

  S({
    line: [3, 4, 5], marks: {},
    say: '准备：小L、小R 站在两头，各自记住"自己这边见过的最高的墙"（left_max、right_max）。绿色的格子是接到水的柱子，灰色是结算过但没接到水的。',
  })

  while (left <= right) {
    lm = Math.max(lm, height[left])
    rm = Math.max(rm, height[right])
    const leftSide = lm < rm
    const i = leftSide ? left : right
    const level = leftSide ? lm : rm
    const w = level - height[i]
    ans += w
    water[i] = w
    S({
      line: leftSide ? [6, 7, 8, 9, 10, 11] : [6, 7, 8, 9, 12, 13, 14],
      window: [Math.min(left, right), Math.max(left, right)],
      marks: done(),
      speaker: leftSide ? 'L' : 'R', mood: w > 0 ? 'happy' : 'calm', moodL: w > 0 ? 'happy' : 'calm', moodR: w > 0 ? 'happy' : 'calm',
      say:
        `左边见过的最高墙 ${lm}，右边见过的最高墙 ${rm}。${leftSide ? '左边的墙更矮' : '右边的墙更矮（或一样高）'}，` +
        `所以${leftSide ? '小L' : '小R'}脚下这根柱子（高 ${height[i]}）的水位就是 ${level}——另一边一定有不矮于它的墙。` +
        (w > 0 ? `能接 ${w} 格水，累计 ${ans}。` : `接不到水，累计 ${ans}。`),
    })
    if (leftSide) left++
    else right--
  }

  S({
    line: 15, marks: done(),
    say: `两人碰头，所有柱子都结算完了，答案 = ${ans}。`,
  })
  return steps
}
