// Leetcode 409 · 最长回文串
// 故事：字母两两配对摆在两边，最后中间还能放一个落单的。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def longestPalindrome(self, s: str) -> int:
        odd = set()
        length = 0
        for c in s:
            if c in odd:
                odd.remove(c)
                length += 2
            else:
                odd.add(c)
        return length + 1 if odd else length
`

export function trace({ s = '' } = {}) {
  s = String(s)
  if (!/^[a-zA-Z]{1,14}$/.test(s)) return only([], T('请输入 1 到 14 个字母。', 'Enter 1 to 14 letters.'))
  const cells = s.split('')
  const { steps, snap } = makeRecorder(cells)
  const odd = new Map()
  let length = 0
  const marks = {}
  const S = (o) => snap({ cells, marks: { ...marks }, vars: [{ name: 'odd', kind: 'set', value: [...odd.keys()] }, { name: 'length', value: length }], ...o })
  S({ line: [3, 4], speaker: 'K', say: T('odd 里放还没配上对的字母。大小写算不同的字母。', 'odd holds letters still waiting for a partner. Case matters.') })
  cells.forEach((c, i) => {
    if (odd.has(c)) {
      marks[odd.get(c)] = 'add'
      marks[i] = 'add'
      odd.delete(c)
      length += 2
      S({ line: [6, 7, 8], speaker: 'K', mood: 'happy', say: T(`${c} 找到了搭档，一左一右摆好，长度 ${length}。`, `${c} found its partner: one on each side, length ${length}.`) })
    } else {
      odd.set(c, i)
      marks[i] = 'probe'
      S({ line: [9, 10], speaker: 'K', say: T(`${c} 暂时落单，先记下。`, `${c} is single for now; remember it.`) })
    }
  })
  const ans = odd.size ? length + 1 : length
  S({ line: 11, speaker: 'K', mood: 'happy', say: T(`${odd.size ? '还有落单的字母，挑一个放正中间。' : '全部成对。'}答案 = ${ans}。`, `${odd.size ? 'Some letters are single: put one in the middle.' : 'Everything is paired.'} Answer = ${ans}.`) })
  return steps
}
