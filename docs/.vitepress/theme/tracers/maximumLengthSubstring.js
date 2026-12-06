// Leetcode 3090 · 每个字符最多出现两次的最长子字符串
// 故事：同一种珠子在手链上最多 2 颗。
import { makeRecorder, win, only, markWhere, recordText } from './_kit.js'

export const code = `class Solution:
    def maximumLengthSubstring(self, s: str) -> int:
        cnt = defaultdict(int)
        left = max_len = 0
        for right, c in enumerate(s):
            cnt[c] += 1
            while cnt[c] > 2:
                cnt[s[left]] -= 1
                left += 1
            max_len = max(max_len, right - left + 1)
        return max_len
`

export function trace({ s = '' } = {}) {
  const cells = [...s]
  if (!cells.length) return only(cells, '请输入至少一个字符。')
  const { steps, snap } = makeRecorder(cells)
  const cnt = {}
  let left = 0
  let maxLen = 0
  let best = null

  const S = (o) =>
    snap({
      left,
      best,
      vars: [
        { name: 'cnt', kind: 'map', value: { ...cnt } },
        { name: 'left', value: left },
        { name: 'right', value: o.right ?? '—' },
        { name: 'max_len', value: maxLen },
      ],
      ...o,
    })

  S({ line: [3, 4], say: '准备：手链是空的，计数器 cnt 也是空的，max_len = 0。' })

  for (let right = 0; right < cells.length; right++) {
    const c = cells[right]
    cnt[c] = (cnt[c] || 0) + 1

    if (cnt[c] > 2) {
      S({
        right, line: [5, 6, 7], window: win(left, right),
        marks: markWhere(cells, left, right, (x) => x === c, 'conflict'),
        speaker: 'R', mood: 'surprised', moodR: 'surprised',
        say: `小R 串上「${c}」——手链上有 3 颗「${c}」了，超过 2 颗！小L 得从尾巴拆。`,
      })
      while (cnt[c] > 2) {
        const out = cells[left]
        if (--cnt[out] === 0) delete cnt[out]
        left++
        const ok = cnt[c] <= 2
        S({
          right, line: [8, 9], window: win(left, right), marks: { [left - 1]: 'drop' },
          speaker: 'L', mood: ok ? 'happy' : 'calm', moodL: ok ? 'happy' : 'calm',
          say: ok
            ? `小L 拆下「${out}」，现在「${c}」只剩 2 颗，又合法了！`
            : `小L 拆下「${out}」，「${c}」还是 3 颗，继续拆。`,
        })
      }
    }

    const len = right - left + 1
    const rec = len > maxLen
    const conflicted = steps.at(-1).speaker === 'L'
    if (rec) {
      maxLen = len
      best = [left, right]
    }
    S({
      right, line: conflicted ? [10] : [5, 6, 10], window: [left, right], marks: { [right]: 'add' },
      speaker: 'R', mood: rec ? 'happy' : 'calm', moodR: rec ? 'happy' : 'calm',
      say: conflicted
        ? `手链现在是「${s.slice(left, right + 1)}」，${recordText(len, rec, maxLen)}`
        : `小R 串上「${c}」（第 ${cnt[c]} 颗「${c}」，没超过 2 颗）。手链「${s.slice(left, right + 1)}」，${recordText(len, rec, maxLen)}`,
    })
  }

  S({
    line: 11,
    say: `走完了！最长的手链是「${s.slice(best[0], best[1] + 1)}」（绿色虚线），答案 = ${maxLen}。`,
  })
  return steps
}
