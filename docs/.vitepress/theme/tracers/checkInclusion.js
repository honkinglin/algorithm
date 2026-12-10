// Leetcode 567 · 字符串的排列
// 故事：s1 是一份"配方"（每种字母要几个）。定长手链（长度 = len(s1)）在 s2 上滑，
// 每一格都比一下：手链里每种字母的个数，和配方完全一样吗？一样就是排列。
import { makeRecorder, only } from './_kit.js'

export const code = `class Solution:
    def checkInclusion(self, s1: str, s2: str) -> bool:
        n1, n2 = len(s1), len(s2)
        if n1 > n2:
            return False
        count1 = [0] * 26
        count2 = [0] * 26
        for i in range(n1):
            count1[ord(s1[i]) - ord('a')] += 1
            count2[ord(s2[i]) - ord('a')] += 1
        for i in range(n2 - n1):
            if count1 == count2:
                return True
            count2[ord(s2[i]) - ord('a')] -= 1
            count2[ord(s2[i + n1]) - ord('a')] += 1
        return count1 == count2
`

const tally = (str) => {
  const m = new Map()
  for (const c of str) m.set(c, (m.get(c) ?? 0) + 1)
  return [...m].sort().map(([k, v]) => `${k}×${v}`)
}

export function trace({ s1 = '', s2 = '' } = {}) {
  const a = [...s1]
  const b = [...s2]
  if (!a.length || !b.length) return only([], 's1 和 s2 都至少要有一个字符。')
  const n1 = a.length
  const { steps, snap } = makeRecorder(b)
  const want = tally(s1).join(' ')

  if (n1 > b.length) {
    snap({ line: [3, 4, 5], say: `s1 有 ${n1} 个字符，比 s2（${b.length} 个）还长，不可能包含它的排列，答案 = false。` })
    return steps
  }

  snap({ line: [3, 6, 7], say: `准备：配方 s1 = 「${s1}」，每种字母要几个：${want}。手链长度固定为 ${n1}，在 s2 上从头往后滑。` })

  for (let w = 0; w + n1 <= b.length; w++) {
    const sub = b.slice(w, w + n1).join('')
    const got = tally(sub).join(' ')
    const eq = got === want
    const slide = w === 0 ? '先把前面 ' + n1 + ' 颗串成手链。' : `手链右移：摘掉「${b[w - 1]}」，串上「${b[w + n1 - 1]}」。`
    snap({
      left: w, right: w + n1 - 1, window: [w, w + n1 - 1], marks: eq ? Object.fromEntries(Array.from({ length: n1 }, (_, i) => [w + i, 'add'])) : {},
      line: eq ? [11, 12, 13] : w === 0 ? [8, 9, 10, 11, 12] : [11, 12, 14, 15],
      vars: [{ name: '配方 count1', kind: 'set', value: tally(s1) }, { name: '手链 count2', kind: 'set', value: tally(sub) }],
      speaker: 'R', mood: eq ? 'happy' : 'calm', moodL: eq ? 'happy' : 'calm', moodR: eq ? 'happy' : 'calm',
      say: `${slide}手链里是「${sub}」：${got}。` + (eq ? `和配方完全一样！s2 里有 s1 的排列，答案 = true。` : '和配方不一样，继续滑。'),
    })
    if (eq) return steps
  }

  snap({ line: 16, say: '所有位置的手链都和配方不一样，答案 = false。' })
  return steps
}
