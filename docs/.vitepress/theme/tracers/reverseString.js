// Leetcode 344 · 反转字符串
// 故事：小L、小R 从两头往中间走，每走到一对就互换位置。
import { makeRecorder, win, only } from './_kit.js'

export const code = `class Solution:
    def reverseString(self, s: List[str]) -> None:
        left, right = 0, len(s) - 1
        while left < right:
            s[left], s[right] = s[right], s[left]
            left += 1
            right -= 1
`

export function trace({ s = [] } = {}) {
  const a = [...s]
  if (!a.length) return only([], '请输入至少一个字符。')
  const { steps, snap } = makeRecorder(a.map(String))
  let left = 0
  let right = a.length - 1
  const done = () => {
    const m = {}
    for (let i = 0; i < left; i++) m[i] = 'drop'
    for (let i = right + 1; i < a.length; i++) m[i] = 'drop'
    return m
  }
  const S = (o) =>
    snap({
      cells: a.map(String), left: left <= right ? left : null, right: left <= right ? right : null,
      window: win(left, right), marks: done(),
      vars: [{ name: 'left', value: left }, { name: 'right', value: right }],
      ...o,
    })

  S({ line: 3, say: '准备：小L 站最左边，小R 站最右边。每次互换两人脚下的字符，然后各往里走一步。灰色 = 已经换好的。' })

  while (left < right) {
    const x = a[left]
    const y = a[right]
    ;[a[left], a[right]] = [a[right], a[left]]
    S({
      line: [4, 5], marks: { ...done(), [left]: 'add', [right]: 'add' }, speaker: 'L', mood: 'happy', moodL: 'happy', moodR: 'happy',
      say: `小L 脚下是「${x}」，小R 脚下是「${y}」，互换！现在第 ${left} 格是「${y}」，第 ${right} 格是「${x}」。`,
    })
    left++
    right--
  }

  snap({
    cells: a.map(String), marks: {}, line: 4,
    say: `两人碰头（或擦肩而过）了。中间如果还剩一个字符，它的镜像就是自己，不用动。答案 = ${JSON.stringify(a)}。`,
    vars: [{ name: 'left', value: left }, { name: 'right', value: right }],
  })
  return steps
}
