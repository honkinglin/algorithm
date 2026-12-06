// Leetcode 1358 · 包含所有三种字符的子字符串数目
// 故事：珠子有 a b c 三种颜色，手链三色齐全才合格。
// 关键：[left, right] 已经齐了，往右再延长也一定齐 → 以 left 为起点的合格手链有 n - right 条。
import { makeRecorder, win, only } from './_kit.js'

export const code = `class Solution:
    def numberOfSubstrings(self, s: str) -> int:
        cnt = defaultdict(int)
        left = ans = 0
        for right, c in enumerate(s):
            cnt[c] += 1
            while cnt['a'] and cnt['b'] and cnt['c']:
                ans += len(s) - right
                cnt[s[left]] -= 1
                left += 1
        return ans
`

export function trace({ s = '' } = {}) {
  s = s.toLowerCase()
  const cells = [...s]
  if (!cells.length || cells.some((c) => !'abc'.includes(c))) return only(cells, '字符串只能包含 a、b、c。')
  const { steps, snap } = makeRecorder(cells)
  const n = cells.length
  const cnt = { a: 0, b: 0, c: 0 }
  let left = 0
  let ans = 0

  const S = (o) =>
    snap({
      left,
      vars: [
        { name: 'cnt', kind: 'map', value: { ...cnt } },
        { name: 'left', value: left },
        { name: 'right', value: o.right ?? '—' },
        { name: 'ans', value: ans },
      ],
      ...o,
    })
  const full = () => cnt.a > 0 && cnt.b > 0 && cnt.c > 0
  const missing = () => ['a', 'b', 'c'].filter((c) => !cnt[c]).join('、')

  S({ line: [3, 4], say: '准备：手链是空的，三种颜色都是 0 颗，ans = 0。' })

  for (let right = 0; right < n; right++) {
    const c = cells[right]
    cnt[c]++
    const ok = full()
    S({
      right, line: ok ? [5, 6, 7] : [5, 6], window: win(left, right), marks: { [right]: 'add' },
      speaker: 'R', mood: ok ? 'happy' : 'calm', moodR: ok ? 'happy' : 'calm',
      say: `小R 串上「${c}」。` + (ok ? '三色齐了，合格！' : `三色还没齐（缺 ${missing()}），继续往前。`),
    })

    while (full()) {
      const add = n - right
      ans += add
      const ext = {}
      for (let i = right + 1; i < n; i++) ext[i] = 'ext'
      S({
        right, line: 8, window: win(left, right), marks: ext,
        speaker: 'L', mood: 'happy', moodL: 'happy',
        say:
          `从小L（第 ${left} 颗）出发，终点在小R 或更右边（绿色虚线圈）的手链都合格——往右延长只会更齐。` +
          `一共 ${add} 条，累计 ans = ${ans}。`,
      })
      const out = cells[left]
      cnt[out]--
      left++
      const still = full()
      S({
        right, line: [9, 10], window: win(left, right), marks: { [left - 1]: 'drop' },
        speaker: 'L',
        say: `小L 拆下「${out}」，换下一个起点：` + (still ? '三色还齐，继续数！' : `缺 ${out} 了，换小R 往前找。`),
      })
    }
  }

  S({ line: 11, say: `走完了！每个起点只数一次，答案 = ${ans}。` })
  return steps
}
