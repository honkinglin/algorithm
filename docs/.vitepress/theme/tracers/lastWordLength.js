// Leetcode 58 · 最后一个单词的长度
// 故事：从队尾往回走，先跳过空位，再数人。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def lengthOfLastWord(self, s: str) -> int:
        i = len(s) - 1
        while s[i] == ' ':
            i -= 1
        length = 0
        while i >= 0 and s[i] != ' ':
            length += 1
            i -= 1
        return length
`

export function trace({ s = '' } = {}) {
  s = String(s)
  if (s.length > 14 || !/^[A-Za-z ]+$/.test(s) || !s.trim()) return only([], T('请输入最多 14 个字符，只含字母和空格，且至少有一个字母。', 'Enter up to 14 characters: letters and spaces, with at least one letter.'))
  const cells = [...s].map((c) => (c === ' ' ? '␣' : c))
  const { steps, snap } = makeRecorder(cells)
  let i = s.length - 1
  let length = 0
  const marks = {}
  const S = (o) => snap({ cells, marks: { ...marks }, vars: [{ name: 'length', value: length }], ...o })
  S({ line: 3, speaker: 'K', say: T('从最后一个字符往回走。␣ 表示空格。', 'Walk back from the last character. ␣ marks a space.') })
  while (s[i] === ' ') {
    marks[i] = 'drop'
    S({ line: [4, 5], speaker: 'K', say: T('末尾的空格，跳过。', 'A trailing space: skip it.') })
    i--
  }
  while (i >= 0 && s[i] !== ' ') {
    length++
    marks[i] = 'add'
    S({ line: [7, 8, 9], speaker: 'K', say: T(`字母 ${s[i]}，长度 ${length}。`, `Letter ${s[i]}: length ${length}.`) })
    i--
  }
  S({ line: 10, speaker: 'K', mood: 'happy', say: T(`碰到空格或开头，停。答案 = ${length}。`, `Stop at a space or the start. Answer = ${length}.`) })
  return steps
}
