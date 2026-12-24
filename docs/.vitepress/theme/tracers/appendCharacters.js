// Leetcode 2486 · 追加字符以获得子序列
// 故事：在长句子里按顺序找 t 的字母，找不到的那截尾巴只能自己补上。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def appendCharacters(self, s: str, t: str) -> int:
        j = 0
        for c in s:
            if j < len(t) and c == t[j]:
                j += 1
        return len(t) - j
`

export function trace({ s = '', t = '' } = {}) {
  if (!s || !t || s.length > 14 || t.length > 10) return only([], T('s 最多 14 个字符，t 最多 10 个字符。', 's has at most 14 characters and t at most 10.'))
  const cells = s.split('')
  const { steps, snap } = makeRecorder(cells)
  let j = 0
  const marks = {}
  const S = (i, o) => snap({ right: i, marks: { ...marks }, stack: { type: 'queue', items: t.slice(j).split(''), label: T('t 还差', 't missing') }, vars: [{ name: 'j', value: j }], ...o })
  S(null, { line: 3, speaker: 'K', say: T('想让 t 成为 s 的子序列。先看看 s 里已经能按顺序配上 t 的开头几个字母。', 'We want t to be a subsequence of s. First see how long a prefix of t already appears in order.') })
  for (let i = 0; i < s.length && j < t.length; i++) {
    if (s[i] === t[j]) {
      marks[i] = 'add'
      j++
      S(i, { line: [4, 5, 6], speaker: 'R', mood: 'happy', say: T(`${s[i]} 正是 t 下一个要找的字母，j = ${j}。`, `${s[i]} is the next letter t needs; j = ${j}.`) })
    } else {
      marks[i] = 'drop'
      S(i, { line: [4, 5], speaker: 'R', say: T(`${s[i]} 不是要找的 ${t[j]}，跳过。`, `${s[i]} is not the wanted ${t[j]}; skip it.`) })
    }
  }
  const out = t.length - j
  S(null, { line: 7, speaker: 'K', mood: 'happy', say: T(`t 里剩下 ${out} 个字母没配上，只能追加到 s 末尾。答案 = ${out}。`, `${out} letter${out === 1 ? '' : 's'} of t remain unmatched and must be appended to s. Answer = ${out}.`) })
  return steps
}
