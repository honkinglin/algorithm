// Leetcode 151 · 反转字符串中的单词
// 故事：从队尾往前走，每遇到一个单词就整个抄下来，空格不抄。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def reverseWords(self, s: str) -> str:
        res = []
        i = len(s) - 1
        while i >= 0:
            if s[i] == ' ':
                i -= 1
                continue
            j = i
            while i >= 0 and s[i] != ' ':
                i -= 1
            res.append(s[i + 1:j + 1])
        return ' '.join(res)
`

export function trace({ s = '' } = {}) {
  s = String(s)
  if (s.length > 20 || !/^[A-Za-z0-9 ]+$/.test(s) || !s.trim()) return only([], T('最多 20 个字符，只含字母、数字和空格，至少一个单词。', 'At most 20 characters of letters, digits and spaces, with at least one word.'))
  const cells = s.split('').map((c) => (c === ' ' ? '␣' : c))
  const { steps, snap } = makeRecorder(cells)
  const res = []
  const S = (marks, o) => snap({ cells, marks, vars: [{ name: 'res', value: res.join(' | ') || '-' }], ...o })
  S({}, { line: [3, 4], speaker: 'K', say: T('指针从最后一个字符开始往左走（␣ 表示空格）。', 'Start at the last character and walk left (␣ is a space).') })
  let i = s.length - 1
  while (i >= 0) {
    if (s[i] === ' ') {
      let k = i
      while (k >= 0 && s[k] === ' ') k--
      const marks = {}
      for (let x = k + 1; x <= i; x++) marks[x] = 'drop'
      S(marks, { line: [6, 7, 8], speaker: 'K', say: T(`跳过 ${i - k} 个空格。`, `Skip ${i - k} space(s).`) })
      i = k
      continue
    }
    const j = i
    while (i >= 0 && s[i] !== ' ') i--
    const w = s.slice(i + 1, j + 1)
    res.push(w)
    const marks = {}
    for (let x = i + 1; x <= j; x++) marks[x] = 'add'
    S(marks, { line: [9, 10, 11, 12], speaker: 'K', say: T(`下标 ${i + 1} 到 ${j} 是单词 ${w}，整个抄进 res。`, `Indices ${i + 1} to ${j} form the word ${w}; copy it into res.`) })
  }
  S({}, { line: 13, speaker: 'K', mood: 'happy', say: T(`单词之间用一个空格连起来。答案 = ${res.join(' ')}。`, `Join the words with single spaces. Answer = ${res.join(' ')}.`) })
  return steps
}
