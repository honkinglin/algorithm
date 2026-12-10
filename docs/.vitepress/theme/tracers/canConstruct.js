// Leetcode 383 · 赎金信
// 故事：先把杂志里每个字母有几个，记在"库存本"上；再看赎金信，每用一个字母就扣一个库存，不够就失败。
import { makeRecorder, only } from './_kit.js'

export const code = `class Solution:
    def canConstruct(self, ransomNote: str, magazine: str) -> bool:
        cache = {}
        for ch in magazine:
            cache[ch] = cache.get(ch, 0) + 1
        for ch in ransomNote:
            if cache.get(ch, 0) == 0:
                return False
            cache[ch] -= 1
        return True
`

export function trace({ ransomNote = '', magazine = '' } = {}) {
  const note = [...ransomNote]
  const mag = [...magazine]
  if (!note.length || !mag.length) return only([], '赎金信和杂志都至少要有一个字符。')
  const { steps, snap } = makeRecorder(mag)
  const cache = new Map()
  const stock = () => [...cache].map(([k, v]) => `${k}×${v}`)
  const S = ({ cells, i = null, marks = {}, ...o }) =>
    snap({ cells, right: i, marks, vars: [{ name: '库存本 cache', kind: 'set', value: stock() }], ...o })

  S({ cells: mag, line: 3, say: '准备：先把杂志上每个字母有几个，记在「库存本」（哈希表）上。小R 在杂志上一个个数。' })

  const m1 = {}
  mag.forEach((ch, i) => {
    cache.set(ch, (cache.get(ch) ?? 0) + 1)
    m1[i] = 'add'
    S({
      cells: mag, i, line: [4, 5], marks: { ...m1 }, speaker: 'R',
      say: `杂志第 ${i} 个字母「${ch}」，库存本里「${ch}」记成 ${cache.get(ch)} 个。`,
    })
  })

  S({ cells: note, line: 6, say: '杂志数完了。现在看赎金信：每用一个字母，就从库存里扣一个。' })

  const m2 = {}
  for (let i = 0; i < note.length; i++) {
    const ch = note[i]
    if ((cache.get(ch) ?? 0) === 0) {
      m2[i] = 'conflict'
      S({
        cells: note, i, line: [6, 7, 8], marks: { ...m2 }, speaker: 'R', mood: 'surprised', moodR: 'surprised',
        say: `赎金信第 ${i} 个字母「${ch}」，库存本里${cache.has(ch) ? `「${ch}」已经用光了` : `根本没有「${ch}」`}，凑不出来，答案 = false。`,
      })
      return steps
    }
    cache.set(ch, cache.get(ch) - 1)
    m2[i] = 'add'
    S({
      cells: note, i, line: [6, 7, 9], marks: { ...m2 }, speaker: 'R', mood: 'happy', moodR: 'happy',
      say: `赎金信第 ${i} 个字母「${ch}」，库存够，扣掉一个，「${ch}」还剩 ${cache.get(ch)} 个。`,
    })
  }

  S({ cells: note, line: 10, marks: { ...m2 }, say: '赎金信的每个字母都找到了库存，答案 = true。' })
  return steps
}
