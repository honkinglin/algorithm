// Leetcode 387 · 字符串中的第一个唯一字符
// 故事：先点一遍人数，再从头找第一个只出现一次的。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def firstUniqChar(self, s: str) -> int:
        cnt = Counter(s)
        for i, c in enumerate(s):
            if cnt[c] == 1:
                return i
        return -1
`

export function trace({ s = '' } = {}) {
  s = String(s)
  if (!/^[a-z]{1,14}$/.test(s)) return only([], T('请输入 1 到 14 个小写字母。', 'Enter 1 to 14 lowercase letters.'))
  const cells = s.split('')
  const { steps, snap } = makeRecorder(cells)
  const cnt = new Map()
  for (const c of s) cnt.set(c, (cnt.get(c) || 0) + 1)
  const marks = {}
  const S = (o) => snap({ cells, marks: { ...marks }, vars: [{ name: 'cnt', kind: 'map', value: [...cnt] }], ...o })
  S({ line: 3, speaker: 'K', say: T('第一遍：统计每个字母出现几次。', 'First pass: count every letter.') })
  for (let i = 0; i < s.length; i++) {
    const n = cnt.get(s[i])
    if (n === 1) {
      marks[i] = 'add'
      S({ line: [5, 6], speaker: 'K', mood: 'happy', say: T(`${s[i]} 只出现 1 次，它是第一个唯一字符，下标 ${i}。答案 = ${i}。`, `${s[i]} appears once, so it is the first unique character, at index ${i}. Answer = ${i}.`) })
      return steps
    }
    marks[i] = 'drop'
    S({ line: [4, 5], speaker: 'K', say: T(`${s[i]} 出现了 ${n} 次，不是唯一的。`, `${s[i]} appears ${n} times, not unique.`) })
  }
  S({ line: 7, speaker: 'K', say: T('没有只出现一次的字母。答案 = -1。', 'No letter appears exactly once. Answer = -1.') })
  return steps
}
