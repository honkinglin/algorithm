// Leetcode 647 · 回文子串
// 故事：往池塘里丢石子，从每个落点向两边扩散波纹，两边字母一样就数一圈。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def countSubstrings(self, s: str) -> int:
        count = 0
        for center in range(2 * len(s) - 1):
            l = center // 2
            r = l + center % 2
            while l >= 0 and r < len(s) and s[l] == s[r]:
                count += 1
                l -= 1
                r += 1
        return count
`

export function trace({ s = '' } = {}) {
  if (!s.length || s.length > 6) return only([], T('请输入 1 到 6 个字符。', 'Enter 1 to 6 characters.'))
  const { steps, snap } = makeRecorder([...s])
  let count = 0
  const S = (o) => snap({ vars: [{ name: 'count', value: count }], ...o })
  S({ line: 3, speaker: 'K', say: T('回文是对称的。枚举每个对称中心：某个字母上，或两个字母中间。', 'A palindrome is symmetric. Try every center: on a letter, or between two letters.') })
  for (let c = 0; c < 2 * s.length - 1; c++) {
    let l = c >> 1
    let r = l + (c % 2)
    const at = c % 2 ? T(`下标 ${l} 和 ${r} 中间`, `between index ${l} and ${r}`) : T(`下标 ${l} 上`, `on index ${l}`)
    let found = 0
    while (l >= 0 && r < s.length && s[l] === s[r]) {
      count++
      found++
      S({ line: [7, 8, 9, 10], speaker: 'K', mood: 'happy', window: [l, r], pointers: [{ name: 'L', index: l }, { name: 'R', index: r }], say: T(`中心在${at}："${s.slice(l, r + 1)}" 是回文，count = ${count}。`, `Center ${at}: "${s.slice(l, r + 1)}" is a palindrome, count = ${count}.`) })
      l--
      r++
    }
    if (!found) S({ line: [4, 5, 6, 7], speaker: 'K', pointers: [{ name: 'L', index: l }, { name: 'R', index: r }], say: T(`中心在${at}：两边字母不同，扩不出去。`, `Center ${at}: the two letters differ, so nothing grows here.`) })
  }
  S({ line: 11, speaker: 'K', mood: 'happy', say: T(`所有中心都试过了。答案 = ${count}。`, `Every center has been tried. Answer = ${count}.`) })
  return steps
}
