// Leetcode 524 · 通过删除字母匹配到字典里最长单词
// 故事：从一长串字母里划掉几个，看看能拼出名单上的哪个词。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def findLongestWord(self, s: str, dictionary: List[str]) -> str:
        best = ''
        for word in dictionary:
            i = 0
            for c in s:
                if i < len(word) and word[i] == c:
                    i += 1
            if i == len(word) and (len(word), best) > (len(best), word):
                best = word
        return best
`

const parse = (v) => (Array.isArray(v) ? v : String(v ?? '').split(/[,;，；\s]+/).filter(Boolean))

export function trace({ s = '', dictionary = [] } = {}) {
  const words = parse(dictionary)
  if (!s || s.length > 14 || !words.length || words.length > 6 || words.some((w) => w.length > 14)) return only([], T('s 最多 14 个字符，字典里 1 到 6 个单词。', 's has at most 14 characters and the dictionary 1 to 6 words.'))
  const cells = s.split('')
  const { steps, snap } = makeRecorder(cells)
  let best = ''
  const vars = (word, i) => [{ name: 'word', value: word }, { name: 'i', value: i }, { name: 'best', value: `"${best}"` }]
  snap({ line: 3, speaker: 'K', say: T('对字典里的每个词，看它能不能按顺序在 s 里一个字母一个字母地找齐。', 'For each dictionary word, check whether its letters can be found in s in order.') })
  for (const word of words) {
    let i = 0
    const marks = {}
    cells.forEach((c, j) => {
      if (i < word.length && word[i] === c) {
        marks[j] = 'add'
        i++
      }
    })
    const ok = i === word.length
    const better = ok && (word.length > best.length || (word.length === best.length && word < best))
    if (better) best = word
    snap({ marks, vars: vars(word, i), line: better ? [9, 10] : [6, 7, 8, 9], speaker: 'K', mood: better ? 'happy' : 'calm', say: !ok ? T(`"${word}"：只对上了 ${i} 个字母，拼不出来。`, `"${word}": only ${i} letter${i === 1 ? '' : 's'} matched, so it cannot be formed.`) : better ? T(`"${word}"：全找到了（绿色），比目前的答案更好，记下。`, `"${word}": every letter found (green), and it beats the current best.`) : T(`"${word}"：能拼出来，但不比 "${best}" 长（一样长时取字典序小的）。`, `"${word}": it can be formed but does not beat "${best}" (ties go to the alphabetically smaller).`) })
  }
  snap({ vars: [{ name: 'best', value: `"${best}"` }], line: 11, speaker: 'K', mood: 'happy', say: T(`字典看完了。答案 = "${best}"。`, `The dictionary is finished. Answer = "${best}".`) })
  return steps
}
