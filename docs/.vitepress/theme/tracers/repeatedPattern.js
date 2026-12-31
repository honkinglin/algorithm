// Leetcode 459 · 重复的子字符串
// 故事：挑一段当印章，看能不能一下一下盖出整个字符串。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def repeatedSubstringPattern(self, s: str) -> bool:
        n = len(s)
        for size in range(1, n // 2 + 1):
            if n % size:
                continue
            if s[:size] * (n // size) == s:
                return True
        return False
`

export function trace({ s = '' } = {}) {
  const a = String(s).split('')
  const n = a.length
  if (!n || n > 12 || !/^[a-z]+$/.test(a.join(''))) return only([], T('请输入 1 到 12 个小写字母。', 'Enter 1 to 12 lowercase letters.'))
  const { steps, snap } = makeRecorder(a)
  const S = (o) => snap({ cells: a, ...o })
  S({ line: 3, speaker: 'K', say: T(`长度 ${n}。印章长度最多是一半。`, `Length ${n}. A stamp can be at most half of it.`) })
  for (let size = 1; size <= n >> 1; size++) {
    const unit = a.slice(0, size).join('')
    if (n % size) {
      S({ line: [5, 6], window: [0, size - 1], vars: [{ name: 'size', value: size }], speaker: 'K', say: T(`${n} 不能被 ${size} 整除，盖不满，跳过。`, `${n} is not divisible by ${size}: skip.`) })
      continue
    }
    const bad = a.findIndex((ch, i) => ch !== a[i % size])
    const marks = {}
    for (let i = 0; i < (bad < 0 ? n : bad); i++) marks[i] = 'add'
    if (bad >= 0) marks[bad] = 'conflict'
    S({ line: 7, window: [0, size - 1], marks, vars: [{ name: 'size', value: size }], speaker: 'K', mood: bad < 0 ? 'happy' : 'calm', say: bad < 0 ? T(`用 ${unit} 盖 ${n / size} 次，正好一样。`, `Stamping ${unit} ${n / size} times matches exactly.`) : T(`用 ${unit} 去盖，下标 ${bad} 对不上。`, `Stamping ${unit} fails at index ${bad}.`) })
    if (bad < 0) {
      S({ line: 8, marks, speaker: 'K', mood: 'happy', say: T('找到了印章。答案 = true。', 'Found the stamp. Answer = true.') })
      return steps
    }
  }
  S({ line: 9, speaker: 'K', say: T('没有合适的印章。答案 = false。', 'No stamp works. Answer = false.') })
  return steps
}
