// Leetcode 2730 · 找到最长的半重复子字符串
// 故事：相邻两颗珠子一样叫"撞色"，手链上最多允许 1 处撞色。
import { makeRecorder, win, only, recordText } from './_kit.js'

export const code = `class Solution:
    def longestSemiRepetitiveSubstring(self, s: str) -> int:
        left = pairs = 0
        ans = 1
        for right in range(1, len(s)):
            if s[right] == s[right - 1]:
                pairs += 1
            while pairs > 1:
                if s[left] == s[left + 1]:
                    pairs -= 1
                left += 1
            ans = max(ans, right - left + 1)
        return ans
`

export function trace({ s = '' } = {}) {
  const cells = [...s]
  if (!cells.length) return only(cells, '请输入至少一个字符。')
  const { steps, snap } = makeRecorder(cells)
  let left = 0
  let pairs = 0
  let ans = 1
  let best = [0, 0]

  const S = (o) =>
    snap({
      left,
      best,
      vars: [
        { name: 'pairs', value: pairs },
        { name: 'left', value: left },
        { name: 'right', value: o.right ?? '—' },
        { name: 'ans', value: ans },
      ],
      ...o,
    })
  // 窗口里所有撞色的位置标黄；newest 指定最新那一处标红
  const pairMarks = (l, r, newest = -1) => {
    const m = {}
    for (let i = l + 1; i <= r; i++) {
      if (cells[i] === cells[i - 1]) m[i - 1] = m[i] = i === newest ? 'conflict' : 'warn'
    }
    return m
  }

  S({
    right: 0, line: [3, 4], window: [0, 0],
    say: '准备：第一颗珠子先串上，手链长度 1，撞色 pairs = 0，ans = 1。小R 从第 1 颗开始往前走。',
  })

  for (let right = 1; right < cells.length; right++) {
    const c = cells[right]
    const same = c === cells[right - 1]
    if (same) pairs++

    if (pairs > 1) {
      S({
        right, line: [5, 6, 7, 8], window: win(left, right), marks: pairMarks(left, right, right),
        speaker: 'R', mood: 'surprised', moodR: 'surprised',
        say: `小R 串上「${c}」，又和前一颗撞色了！手链上有 2 处撞色，小L 得从尾巴拆，直到拆散旧的那一处。`,
      })
      while (pairs > 1) {
        const broke = cells[left] === cells[left + 1]
        if (broke) pairs--
        left++
        S({
          right, line: broke ? [9, 10, 11] : [9, 11], window: win(left, right),
          marks: { ...pairMarks(left, right), [left - 1]: 'drop' },
          speaker: 'L', mood: broke ? 'happy' : 'calm', moodL: broke ? 'happy' : 'calm',
          say: broke
            ? `小L 拆下「${cells[left - 1]}」，旧的撞色「${cells[left - 1]}${cells[left]}」被拆散了，只剩 1 处，合法！`
            : `小L 拆下「${cells[left - 1]}」，旧的撞色还在，继续拆。`,
        })
      }
    }

    const len = right - left + 1
    const rec = len > ans
    const conflicted = steps.at(-1).speaker === 'L'
    if (rec) {
      ans = len
      best = [left, right]
    }
    S({
      right, line: conflicted ? [12] : same ? [5, 6, 7, 12] : [5, 6, 12], window: [left, right],
      marks: { [right]: 'add', ...pairMarks(left, right) },
      speaker: 'R', mood: rec ? 'happy' : 'calm', moodR: rec ? 'happy' : 'calm',
      say:
        (conflicted
          ? ''
          : same
            ? `小R 串上「${c}」，和前一颗一样——这是第 1 处撞色，还允许。`
            : `小R 串上「${c}」，没撞色。`) +
        `手链「${s.slice(left, right + 1)}」，${recordText(len, rec, ans)}`,
    })
  }

  S({
    line: 13,
    say: `走完了！最长的手链是「${s.slice(best[0], best[1] + 1)}」（绿色虚线），答案 = ${ans}。`,
  })
  return steps
}
