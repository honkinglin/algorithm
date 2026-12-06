// Leetcode 3 · 无重复字符的最长子串 —— 分步轨迹生成器
// 故事设定：字符串是一排珠子，窗口是一条手链。
//   小R：往前捡珠子串到手链上
//   小L：守着手链尾巴，遇到重复就从尾巴拆
// 行号与下面的 code 一一对应，改代码时记得同步 line。

export const code = `class Solution:
    def lengthOfLongestSubstring(self, s: str) -> int:
        seen = set()
        left = 0
        max_len = 0
        for right in range(len(s)):
            while s[right] in seen:
                seen.remove(s[left])
                left += 1
            seen.add(s[right])
            max_len = max(max_len, right - left + 1)
        return max_len
`

export function trace({ s = "" } = {}) {
  const cells = [...s]
  const steps = []
  const seen = new Set()
  let left = 0
  let maxLen = 0
  let best = null

  const win = (l, r) => (r >= l ? [l, r] : null)
  const snap = ({ right = null, moodL = 'calm', moodR = 'calm', ...rest }) => {
    const pointers = cells.length ? [{ name: 'L', index: left, mood: moodL }] : []
    if (right !== null) pointers.push({ name: 'R', index: right, mood: moodR })
    steps.push({
      cells,
      best: best && [...best],
      pointers,
      marks: {},
      vars: [
        { name: 'seen', kind: 'set', value: [...seen] },
        { name: 'left', value: left },
        { name: 'right', value: right ?? '—' },
        { name: 'max_len', value: maxLen },
      ],
      ...rest,
    })
  }

  snap({
    line: [3, 4, 5],
    window: null,
    say: '准备出发：手链是空的（seen 为空），小L 站在起点，最长纪录 max_len = 0。',
  })

  for (let right = 0; right < cells.length; right++) {
    const c = cells[right]

    if (!seen.has(c)) {
      snap({
        right, line: [6, 7], window: win(left, right - 1), marks: { [right]: 'probe' },
        speaker: 'R',
        say: `小R 走到第 ${right} 颗珠子「${c}」。手链上有「${c}」吗？没有，可以直接串！`,
      })
    } else {
      const old = cells.indexOf(c, left)
      snap({
        right, line: 7, window: win(left, right - 1),
        marks: { [right]: 'conflict', [old]: 'conflict' },
        speaker: 'R', mood: 'surprised', moodR: 'surprised',
        say: `小R 走到第 ${right} 颗珠子「${c}」——糟了，手链上第 ${old} 颗已经是「${c}」了！得让小L 从尾巴拆。`,
      })
      while (seen.has(c)) {
        const out = cells[left]
        seen.delete(out)
        left++
        const solved = out === c
        snap({
          right, line: [8, 9], window: win(left, right - 1),
          marks: { [left - 1]: 'drop', [right]: solved ? 'probe' : 'conflict' },
          speaker: 'L', mood: solved ? 'happy' : 'calm', moodL: solved ? 'happy' : 'calm',
          say: solved
            ? `小L 拆下尾巴的「${out}」，往前一步。旧的「${c}」拆掉了，冲突解除！`
            : `小L 拆下尾巴的「${out}」，往前一步。但旧的「${c}」还在手链上，继续拆。`,
        })
      }
    }

    seen.add(c)
    const len = right - left + 1
    const record = len > maxLen
    if (record) {
      maxLen = len
      best = [left, right]
    }
    snap({
      right, line: [10, 11], window: [left, right], marks: { [right]: 'add' },
      speaker: 'R', mood: record ? 'happy' : 'calm', moodR: record ? 'happy' : 'calm',
      say: record
        ? `串上「${c}」！手链现在是「${s.slice(left, right + 1)}」，长度 ${len}，刷新纪录 🎉`
        : `串上「${c}」。手链现在是「${s.slice(left, right + 1)}」，长度 ${len}，没超过纪录 ${maxLen}。`,
    })
  }

  snap({
    line: 12, window: null,
    say: cells.length
      ? `走完了！两个人都没有回过头。最长的不重复手链是「${s.slice(best[0], best[1] + 1)}」（绿色虚线），答案 = ${maxLen}。`
      : '桌上一颗珠子都没有，答案 = 0。',
  })
  return steps
}
