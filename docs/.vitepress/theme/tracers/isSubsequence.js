// Leetcode 392 · 判断子序列
// 故事：小L 拿着"暗号"s，小R 一格一格扫长串 t。每次小R 看到的字符正好是小L 等的那一个，小L 就划掉一个字符。
import { makeRecorder, only } from './_kit.js'

export const code = `class Solution:
    def isSubsequence(self, s: str, t: str) -> bool:
        i, j = 0, 0
        while i < len(s) and j < len(t):
            if s[i] == t[j]:
                i += 1
            j += 1
        return i == len(s)
`

export function trace({ s = '', t = '' } = {}) {
  const T = [...t]
  const cells = T
  if (!T.length) return only([], '请输入 t（长串）。')
  const { steps, snap } = makeRecorder(cells)
  let i = 0
  const marks = {}
  const S = ({ j = null, ...o }) =>
    snap({
      right: j, marks: { ...marks },
      vars: [
        { name: 's', value: s === '' ? '（空）' : s },
        { name: 'i', value: i },
        { name: 'j', value: j ?? '—' },
      ],
      ...o,
    })
  const waiting = () => (i < s.length ? `小L 在等「${s[i]}」` : '小L 要等的字符都等到了')

  S({
    line: 3,
    say: s === ''
      ? '暗号 s 是空的，什么都不用找，空串是任何字符串的子序列。'
      : `准备：小L 拿着暗号 s = 「${s}」，在等第 1 个字符「${s[0]}」。小R 在长串 t 上从头往后扫。`,
  })

  for (let j = 0; j < T.length && i < s.length; j++) {
    if (s[i] === T[j]) {
      marks[j] = 'add'
      i++
      S({
        j, line: [4, 5, 6, 7], marks: { ...marks }, speaker: 'L', mood: 'happy', moodL: 'happy', moodR: 'happy',
        say: `小R 走到第 ${j} 格「${T[j]}」，正是小L 等的！划掉一个，${waiting()}。`,
      })
    } else {
      marks[j] = 'drop'
      S({
        j, line: [4, 5, 7], marks: { ...marks }, speaker: 'R',
        say: `小R 走到第 ${j} 格「${T[j]}」，${waiting()}，不是它，跳过。`,
      })
    }
  }

  const ok = i === s.length
  S({
    line: 8, marks: { ...marks }, right: null,
    say: ok
      ? `暗号的 ${s.length} 个字符都按顺序等到了，答案 = true。`
      : `长串扫完了，暗号还剩「${s.slice(i)}」没等到，答案 = false。`,
  })
  return steps
}
