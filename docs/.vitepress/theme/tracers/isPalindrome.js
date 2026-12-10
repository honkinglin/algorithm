// Leetcode 125 · 验证回文串
// 故事：字符串是一排字牌。小L、小R 从两头往中间走，只比较字母和数字，忽略大小写；
// 碰到标点和空格（显示成 ␣）就跳过。
import { makeRecorder, only } from './_kit.js'

export const code = `class Solution:
    def isPalindrome(self, s: str) -> bool:
        left, right = 0, len(s) - 1
        while left < right:
            while left < right and not s[left].isalnum():
                left += 1
            while left < right and not s[right].isalnum():
                right -= 1
            if s[left].lower() != s[right].lower():
                return False
            left += 1
            right -= 1
        return True
`

const isAlnum = (c) => /[a-z0-9]/i.test(c)
const show = (c) => (c === ' ' ? '␣' : c)

export function trace({ s = '' } = {}) {
  const chars = [...s]
  const cells = chars.map(show)
  if (!chars.length) return only(cells, '请输入至少一个字符。')
  const { steps, snap } = makeRecorder(cells)
  let left = 0
  let right = chars.length - 1

  const outside = () => {
    const m = {}
    for (let i = 0; i < left; i++) m[i] = 'drop'
    for (let i = right + 1; i < chars.length; i++) m[i] = 'drop'
    return m
  }
  const S = (o) =>
    snap({
      left, right,
      vars: [{ name: 'left', value: left }, { name: 'right', value: right }],
      ...o,
    })

  S({ line: 3, window: [left, right], say: '准备：小L 站最左边，小R 站最右边。只比较字母和数字，忽略大小写；␣ 表示空格。' })

  while (left < right) {
    if (!isAlnum(chars[left])) {
      const skipped = []
      while (left < right && !isAlnum(chars[left])) { skipped.push(left); left++ }
      S({
        line: [5, 6], window: [left, right],
        marks: { ...outside(), ...Object.fromEntries(skipped.map((i) => [i, 'conflict'])) },
        speaker: 'L', mood: 'surprised', moodL: 'surprised',
        say: `小L 碰到「${skipped.map((i) => show(chars[i])).join('')}」，不是字母也不是数字，跳过，走到第 ${left} 格。`,
      })
    }
    if (!isAlnum(chars[right])) {
      const skipped = []
      while (left < right && !isAlnum(chars[right])) { skipped.push(right); right-- }
      S({
        line: [7, 8], window: [left, right],
        marks: { ...outside(), ...Object.fromEntries(skipped.map((i) => [i, 'conflict'])) },
        speaker: 'R', mood: 'surprised', moodR: 'surprised',
        say: `小R 碰到「${skipped.map((i) => show(chars[i])).join('')}」，不是字母也不是数字，跳过，走到第 ${right} 格。`,
      })
    }
    const a = chars[left]
    const b = chars[right]
    const same = a.toLowerCase() === b.toLowerCase()
    if (!same) {
      S({
        line: [9, 10], window: [left, right], marks: { ...outside(), [left]: 'conflict', [right]: 'conflict' },
        speaker: 'R', mood: 'surprised', moodL: 'surprised', moodR: 'surprised',
        say: `小L 看到「${a}」，小R 看到「${b}」，忽略大小写也不一样——不是回文串，答案 = false。`,
      })
      return steps
    }
    S({
      line: left === right ? [9, 11, 12] : [9, 11, 12], window: [left, right], marks: { ...outside(), [left]: 'add', [right]: 'add' },
      speaker: 'R', mood: 'happy', moodL: 'happy', moodR: 'happy',
      say: left === right
        ? `两人碰到了同一格「${a}」，和自己比当然一样。`
        : `小L 看到「${a}」，小R 看到「${b}」，${a === b ? '一样' : '忽略大小写后一样'}！各往里走一步。`,
    })
    left++
    right--
  }

  snap({
    line: 13, marks: {},
    say: '两人在中间碰头了，所有字母数字都配对成功，是回文串，答案 = true。',
    vars: [{ name: 'left', value: left }, { name: 'right', value: right }],
  })
  return steps
}
