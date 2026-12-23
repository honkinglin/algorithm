// Leetcode 5 · 最长回文子串
// 故事：站在中间往两边照镜子，两边一样就继续向外走。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'
import { win } from './_kit.js'

export const code = `class Solution:
    def longestPalindrome(self, s: str) -> str:
        best = ""
        for center in range(2 * len(s) - 1):
            l, r = center // 2, (center + 1) // 2
            while l >= 0 and r < len(s) and s[l] == s[r]:
                l -= 1
                r += 1
            if r - l - 1 > len(best):
                best = s[l + 1:r]
        return best
`

export function trace({ s = '' } = {}) {
  const cells = [...s]
  if (!cells.length || cells.length > 10) return only(cells.slice(0, 10), T('请输入 1 到 10 个字符。', 'Enter 1 to 10 characters.'))
  const { steps, snap } = makeRecorder(cells)
  let best = ''
  let from = 0
  const vars = () => [{ name: 'best', value: best || '""' }]
  const span = (a, len, kind) => Object.fromEntries(Array.from({ length: len }, (_, i) => [a + i, kind]))
  snap({ vars: vars(), line: 3, speaker: 'K', say: T('回文从中心往两边读是一样的。把每个字符、每两个字符的缝隙都当一次中心，向外扩。', 'A palindrome reads the same outward from its center. Take every character, and every gap between two, as a center and expand.') })
  for (let c = 0; c < 2 * s.length - 1; c++) {
    let l = c >> 1
    let r = (c + 1) >> 1
    const where = l === r ? T(`以 ${s[l]}（下标 ${l}）为中心`, `Center on ${s[l]} (index ${l})`) : T(`以下标 ${l} 和 ${r} 之间的缝为中心`, `Center on the gap between ${l} and ${r}`)
    while (l >= 0 && r < s.length && s[l] === s[r]) { l--; r++ }
    const len = r - l - 1
    const rec = len > best.length
    if (rec) { best = s.slice(l + 1, r); from = l + 1 }
    const found = s.slice(l + 1, r)
    snap({ window: len ? win(l + 1, r - 1) : null, marks: len ? span(l + 1, len, rec ? 'add' : 'ext') : {}, vars: vars(), line: rec ? [4, 5, 6, 7, 8, 9, 10] : [4, 5, 6, 7, 8, 9], speaker: 'K', mood: rec ? 'happy' : 'calm', say: len ? T(`${where}，向外扩到 "${found}"，长 ${len}${rec ? '，刷新纪录 🎉' : '，没超过纪录'}。`, `${where}: expands to "${found}", length ${len}${rec ? ', a new record 🎉' : ', not a record'}.`) : T(`${where}：两边不一样，扩不出去。`, `${where}: the two sides differ, nothing to expand.`) })
  }
  snap({ window: win(from, from + best.length - 1), marks: span(from, best.length, 'add'), vars: vars(), line: 11, speaker: 'K', mood: 'happy', say: T(`所有中心都试过了。答案 = ${best}。`, `Every center has been tried. Answer = ${best}.`) })
  return steps
}
