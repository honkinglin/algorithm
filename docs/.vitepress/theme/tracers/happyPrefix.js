// Leetcode 1392 · 最长快乐前缀
// 故事：找一段既是开头又是结尾的话（不能是整句）。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def longestPrefix(self, s: str) -> str:
        nxt = [0] * len(s)
        k = 0
        for i in range(1, len(s)):
            while k and s[i] != s[k]:
                k = nxt[k - 1]
            if s[i] == s[k]:
                k += 1
            nxt[i] = k
        return s[:nxt[-1]]
`

export function trace({ s = '' } = {}) {
  if (!/^[a-z]{1,12}$/.test(s)) return only([], T('请输入 1 到 12 个小写字母。', 'Enter 1 to 12 lowercase letters.'))
  const { steps, snap } = makeRecorder(s.split(''))
  const nxt = Array(s.length).fill(0)
  let k = 0
  const S = (i, len, o) => snap({ right: i, marks: Object.fromEntries(Array.from({ length: len }, (_, x) => [x, 'add'])), vars: [{ name: 'nxt', value: JSON.stringify(nxt.slice(0, i === null ? 1 : i + 1)) }, { name: 'k', value: len }], ...o })
  S(null, 0, { line: [3, 4], speaker: 'K', say: T('nxt[i]：前 i+1 个字母里，相同的开头和结尾最长有多长。绿色是当前匹配着的开头。', 'nxt[i] is the longest matching start and end within the first i+1 letters. Green marks the matched start.') })
  for (let i = 1; i < s.length; i++) {
    const before = k
    let fell = false
    while (k && s[i] !== s[k]) { k = nxt[k - 1]; fell = true }
    const hit = s[i] === s[k]
    if (hit) k++
    nxt[i] = k
    S(i, k, { line: fell ? [6, 7, 8, 9, 10] : [8, 9, 10], speaker: 'K', say: hit ? T(`${s[i]}${fell ? `：长度 ${before} 接不上，退到较短的再接` : ' 接上了'}，现在长度 ${k}。`, `${s[i]}${fell ? `: length ${before} cannot extend, so fall back and extend the shorter one` : ' extends it'}; length is now ${k}.`) : T(`${s[i]} 接不上任何开头，长度归 0。`, `${s[i]} extends no start, so the length is 0.`) })
  }
  const out = s.slice(0, k)
  S(null, k, { line: 11, speaker: 'K', mood: 'happy', say: out ? T(`最后一个值就是结果。答案 = ${out}。`, `The last value gives the result. Answer = ${out}.`) : T('没有这样的前缀。答案 = ""。', 'There is no such prefix. Answer = "".') })
  return steps
}
