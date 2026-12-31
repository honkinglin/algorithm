// Leetcode 557 · 反转字符串中的单词 III
// 故事：每个单词原地转身，单词之间的位置不变。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def reverseWords(self, s: str) -> str:
        words = s.split(' ')
        for i, word in enumerate(words):
            words[i] = word[::-1]
        return ' '.join(words)
`

export function trace({ s = '' } = {}) {
  s = String(s)
  if (s.length > 18 || !/^[A-Za-z']+( [A-Za-z']+)*$/.test(s)) return only([], T('请输入最多 18 个字符，单词之间一个空格。', 'Enter up to 18 characters, words separated by single spaces.'))
  const words = s.split(' ')
  const { steps, snap } = makeRecorder([...words])
  const marks = {}
  const S = (o) => snap({ cells: [...words], marks: { ...marks }, ...o })
  S({ line: 3, speaker: 'K', say: T('先按空格切成一个个单词。', 'Split into words at the spaces.') })
  words.forEach((word, i) => {
    words[i] = [...word].reverse().join('')
    marks[i] = 'add'
    S({ line: [4, 5], speaker: 'K', say: T(`${word} 转身变成 ${words[i]}。`, `${word} turns around into ${words[i]}.`) })
  })
  S({ line: 6, speaker: 'K', mood: 'happy', say: T(`拼回去。答案 = ${words.join(' ')}。`, `Join them back. Answer = ${words.join(' ')}.`) })
  return steps
}
