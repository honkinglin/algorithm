// Leetcode 11 · 盛最多水的容器
// 故事：格子里的数字是木板高度。小L、小R 各站在一端，两块木板围成水桶，
// 水位由矮的那块决定。每次让矮的那个人往里走一步。
import { makeRecorder, only } from './_kit.js'

export const code = `class Solution:
    def maxArea(self, height: List[int]) -> int:
        left, right = 0, len(height) - 1
        ans = 0
        while left < right:
            area = (right - left) * min(height[left], height[right])
            ans = max(ans, area)
            if height[left] < height[right]:
                left += 1
            else:
                right -= 1
        return ans
`

export function trace({ height = [] } = {}) {
  const cells = height.map(String)
  if (height.length < 2) return only(cells, '至少要有两块木板。')
  if (height.some((h) => h < 0)) return only(cells, '木板高度不能是负数。')
  const { steps, snap } = makeRecorder(cells)
  let left = 0
  let right = height.length - 1
  let ans = 0
  let best = null

  const outside = () => {
    const m = {}
    for (let i = 0; i < left; i++) m[i] = 'drop'
    for (let i = right + 1; i < height.length; i++) m[i] = 'drop'
    return m
  }
  const S = (o) =>
    snap({
      left,
      right,
      best,
      vars: [
        { name: 'left', value: left },
        { name: 'right', value: right },
        { name: 'ans', value: ans },
      ],
      ...o,
    })

  S({
    line: [3, 4], window: [left, right],
    say: `准备：小L 站最左边，小R 站最右边，两块木板中间就是水桶。最大容量 ans = 0。`,
  })

  while (left < right) {
    const hl = height[left]
    const hr = height[right]
    const w = right - left
    const h = Math.min(hl, hr)
    const area = w * h
    const rec = area > ans
    if (rec) {
      ans = area
      best = [left, right]
    }
    const moveLeft = hl < hr
    const who = moveLeft ? '小L' : '小R'
    const why = hl === hr ? `两块一样高，动哪边都行，约定让小R 走。` : `矮的是${who}（高 ${h}），它往里走一步。`
    S({
      line: moveLeft ? [5, 6, 7, 8, 9] : [5, 6, 7, 8, 10, 11],
      window: [left, right],
      marks: { ...outside(), [moveLeft ? left : right]: 'conflict' },
      speaker: moveLeft ? 'L' : 'R', mood: rec ? 'happy' : 'calm', moodL: rec ? 'happy' : 'calm', moodR: rec ? 'happy' : 'calm',
      say: `桶宽 ${w}，水位只能到矮的那块 ${h}，容量 ${w} × ${h} = ${area}，${rec ? '刷新纪录 🎉' : `没超过纪录 ${ans}`}。${why}`,
    })
    if (moveLeft) left++
    else right--
  }

  S({
    line: 12, window: null, marks: {},
    say: best
      ? `两人碰头了，水桶围不起来了。最大的水桶是第 ${best[0]} 块和第 ${best[1]} 块木板（绿色虚线），答案 = ${ans}。`
      : `两人碰头了，答案 = ${ans}。`,
  })
  return steps
}
