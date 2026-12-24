// Leetcode 28 · 找出字符串中第一个匹配项的下标
// 故事：对不上时不从头再来：next 表告诉你模式串可以直接滑到哪里。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def strStr(self, haystack: str, needle: str) -> int:
        nxt = [0] * len(needle)
        k = 0
        for i in range(1, len(needle)):
            while k and needle[i] != needle[k]:
                k = nxt[k - 1]
            if needle[i] == needle[k]:
                k += 1
            nxt[i] = k
        k = 0
        for i, c in enumerate(haystack):
            while k and c != needle[k]:
                k = nxt[k - 1]
            if c == needle[k]:
                k += 1
            if k == len(needle):
                return i - k + 1
        return -1
`

export function trace({ haystack = '', needle = '' } = {}) {
  if (!/^[a-z]{1,12}$/.test(haystack) || !/^[a-z]{1,6}$/.test(needle)) return only([], T('haystack 1 到 12 个小写字母，needle 1 到 6 个。', 'haystack has 1 to 12 lowercase letters and needle 1 to 6.'))
  const { steps, snap } = makeRecorder(haystack.split(''))
  const nxt = Array(needle.length).fill(0)
  let k = 0
  for (let i = 1; i < needle.length; i++) {
    while (k && needle[i] !== needle[k]) k = nxt[k - 1]
    if (needle[i] === needle[k]) k++
    nxt[i] = k
  }
  const S = (i, j, o) => snap({ right: i, window: i === null || !j ? null : [i - j + 1, i], vars: [{ name: 'needle', value: needle }, { name: 'nxt', value: JSON.stringify(nxt) }, { name: 'k', value: j }], ...o })
  S(null, 0, { line: [3, 4, 5, 10], speaker: 'K', say: T(`先只看模式串 "${needle}"：nxt[i] 是它前 i+1 个字母里「开头和结尾相同」的最长长度。`, `First study the pattern "${needle}": nxt[i] is the longest length for which the start and end of its first i+1 letters agree.`) })
  k = 0
  for (let i = 0; i < haystack.length; i++) {
    const c = haystack[i]
    let fell = false
    const before = k
    while (k && c !== needle[k]) { k = nxt[k - 1]; fell = true }
    const hit = c === needle[k]
    if (hit) k++
    if (k === needle.length) {
      S(i, k, { line: [17, 18], speaker: 'K', mood: 'happy', say: T(`整个模式串对上了，起点是 ${i - k + 1}。答案 = ${i - k + 1}。`, `The whole pattern matched, starting at ${i - k + 1}. Answer = ${i - k + 1}.`) })
      return steps
    }
    S(i, k, { line: fell ? [13, 14, 15, 16] : [12, 15, 16], speaker: 'K', say: fell ? T(`${c} 接不上已匹配的 ${before} 个，按 nxt 滑到 ${k} 个${hit ? '，这次对上了' : ''}。`, `${c} does not extend the ${before} matched letter${before === 1 ? '' : 's'}; slide using nxt to ${k}${hit ? ', and it matches' : ''}.`) : hit ? T(`${c} 对上了，已匹配 ${k} 个。`, `${c} matches; ${k} matched so far.`) : T(`${c} 和开头也对不上。`, `${c} does not even match the first letter.`) })
  }
  S(null, k, { line: 19, speaker: 'K', mood: 'surprised', say: T('走完了也没整串对上。答案 = -1。', 'The text ended without a full match. Answer = -1.') })
  return steps
}
