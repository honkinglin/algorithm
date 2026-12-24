// Leetcode 214 · 最短回文串
// 故事：只能在前面加字：先找出开头最长的那段回文，剩下的尾巴倒过来贴在前面。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def shortestPalindrome(self, s: str) -> str:
        t = s + '#' + s[::-1]
        nxt = [0] * len(t)
        k = 0
        for i in range(1, len(t)):
            while k and t[i] != t[k]:
                k = nxt[k - 1]
            if t[i] == t[k]:
                k += 1
            nxt[i] = k
        return s[nxt[-1]:][::-1] + s
`

export function trace({ s = '' } = {}) {
  if (!/^[a-z]{1,7}$/.test(s)) return only([], T('请输入 1 到 7 个小写字母。', 'Enter 1 to 7 lowercase letters.'))
  const t = s + '#' + [...s].reverse().join('')
  const { steps, snap } = makeRecorder(t.split(''))
  const nxt = Array(t.length).fill(0)
  let k = 0
  const S = (i, len, o) => snap({ right: i, marks: Object.fromEntries(Array.from({ length: len }, (_, x) => [x, 'add'])), vars: [{ name: 'nxt', value: JSON.stringify(nxt.slice(0, i === null ? 1 : i + 1)) }, { name: 'k', value: len }], ...o })
  S(null, 0, { line: 3, speaker: 'K', say: T(`把 "${s}"、分隔符、反过来的 s 拼在一起。开头最长回文 = 整串「前后缀相同」的最长长度。`, `Join "${s}", a separator and its reverse. The longest palindromic prefix equals the longest border of this string.`) })
  for (let i = 1; i < t.length; i++) {
    while (k && t[i] !== t[k]) k = nxt[k - 1]
    if (t[i] === t[k]) k++
    nxt[i] = k
    S(i, k, { line: [7, 8, 9, 10, 11], speaker: 'K', say: k ? T(`看到 ${t[i]}：结尾的 ${k} 个字符和开头一样。`, `At ${t[i]}: the last ${k} character${k === 1 ? '' : 's'} equal the first ${k}.`) : T(`看到 ${t[i]}：没有相同的开头结尾。`, `At ${t[i]}: no common start and end.`) })
  }
  const out = [...s.slice(k)].reverse().join('') + s
  S(null, k, { line: 12, speaker: 'K', mood: 'happy', say: T(`开头的 ${k} 个字母已经是回文，把剩下的 "${s.slice(k)}" 倒过来贴到前面。答案 = ${out}。`, `The first ${k} letter${k === 1 ? ' is' : 's are'} already a palindrome; reverse the rest "${s.slice(k)}" and put it in front. Answer = ${out}.`) })
  return steps
}
