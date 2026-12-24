// Leetcode 242 · 有效的字母异位词
// 故事：拼字积木：先把 s 的字母倒进盒子清点，再按 t 一个个取出来。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def isAnagram(self, s: str, t: str) -> bool:
        if len(s) != len(t):
            return False
        count = {}
        for c in s:
            count[c] = count.get(c, 0) + 1
        for c in t:
            if not count.get(c):
                return False
            count[c] -= 1
        return True
`

export function trace({ s = '', t = '' } = {}) {
  if (!/^[a-z]{1,12}$/.test(s) || !/^[a-z]{1,12}$/.test(t)) return only([], T('请输入 1 到 12 个小写字母。', 'Enter 1 to 12 lowercase letters.'))
  const { steps, snap } = makeRecorder([])
  const count = {}
  const S = (i, j, mark, o) => snap({
    cells: [],
    vars: [{ name: 'count', value: { ...count }, kind: 'map' }],
    table: { cols: false, rows: [{ label: 's', cells: [...s], marks: i === null ? {} : { [i]: 'probe' } }, { label: 't', cells: [...t], marks: j === null ? {} : { [j]: mark } }] },
    ...o,
  })
  if (s.length !== t.length) {
    S(null, null, null, { line: [3, 4], speaker: 'K', mood: 'surprised', say: T(`长度一个是 ${s.length}，一个是 ${t.length}，不可能是异位词。答案 = false。`, `The lengths are ${s.length} and ${t.length}, so they cannot be anagrams. Answer = false.`) })
    return steps
  }
  S(null, null, null, { line: [3, 5], speaker: 'K', say: T('长度相同，开始清点字母。', 'Same length, so start counting letters.') })
  for (let i = 0; i < s.length; i++) {
    count[s[i]] = (count[s[i]] ?? 0) + 1
    S(i, null, null, { line: [6, 7], speaker: 'K', say: T(`放进一个 ${s[i]}，现在有 ${count[s[i]]} 个。`, `Put in one ${s[i]}: now ${count[s[i]]}.`) })
  }
  for (let j = 0; j < t.length; j++) {
    const c = t[j]
    if (!count[c]) {
      S(null, j, 'conflict', { line: [9, 10], speaker: 'K', mood: 'surprised', say: T(`要取 ${c}，盒子里没有了。答案 = false。`, `Need a ${c}, but none is left. Answer = false.`) })
      return steps
    }
    count[c]--
    S(null, j, 'add', { line: [8, 11], speaker: 'K', say: T(`取出一个 ${c}，还剩 ${count[c]} 个。`, `Take out one ${c}: ${count[c]} left.`) })
  }
  S(null, null, null, { line: 12, speaker: 'K', mood: 'happy', say: T('刚好全部取完。答案 = true。', 'Everything is used up exactly. Answer = true.') })
  return steps
}
