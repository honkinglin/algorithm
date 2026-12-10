// Leetcode 1456 · 定长子串中元音的最大数目
// 故事：定长手链（长度 k）。珠子是字母，元音珠子是「亮珠」。小R 串上新珠、小L 摘掉旧珠，亮珠数只做加减。
import { makeRecorder, only } from './_kit.js'

export const code = `class Solution:
    def maxVowels(self, s: str, k: int) -> int:
        vowels = set('aeiou')
        count = 0
        for i in range(k):
            if s[i] in vowels:
                count += 1
        ans = count
        for i in range(k, len(s)):
            if s[i - k] in vowels:
                count -= 1
            if s[i] in vowels:
                count += 1
            ans = max(ans, count)
        return ans
`

const V = new Set('aeiou')

export function trace({ s = '', k = 1 } = {}) {
  const cells = [...s]
  if (!cells.length) return only(cells, '请输入至少一个字母。')
  if (!(k >= 1 && k <= cells.length)) return only(cells, `k 要在 1 到 ${cells.length} 之间。`)
  const { steps, snap } = makeRecorder(cells)
  let count = 0
  let ans = 0
  const bright = (l, r) => {
    const m = {}
    for (let i = l; i <= r; i++) m[i] = V.has(cells[i]) ? 'add' : 'probe'
    return m
  }
  const S = (o) => snap({ vars: [{ name: 'count', value: count }, { name: 'ans', value: ans }], ...o })

  snap({ line: 3, say: `准备：手链固定长 ${k}。元音 a e i o u 是「亮珠」，我们数每条手链里有几颗亮珠。` })
  for (let i = 0; i < k; i++) if (V.has(cells[i])) count++
  ans = count
  S({
    line: [4, 5, 6, 7, 8], window: [0, k - 1], left: 0, right: k - 1, marks: bright(0, k - 1),
    speaker: 'R', say: `先串起前 ${k} 颗：亮珠 ${count} 颗，count = ${count}，ans = ${ans}。`,
  })

  for (let i = k; i < cells.length; i++) {
    const out = cells[i - k]
    const inn = cells[i]
    const lose = V.has(out)
    const gain = V.has(inn)
    if (lose) count--
    if (gain) count++
    const rec = count > ans
    ans = Math.max(ans, count)
    const bits = []
    bits.push(lose ? `小L 摘掉 ${out}（亮珠，−1）` : `小L 摘掉 ${out}（不是亮珠）`)
    bits.push(gain ? `小R 串上 ${inn}（亮珠，+1）` : `小R 串上 ${inn}（不是亮珠）`)
    S({
      line: [9, 10, 11, 12, 13, 14], window: [i - k + 1, i], left: i - k + 1, right: i, marks: { ...bright(i - k + 1, i), [i - k]: 'drop' },
      speaker: 'R', mood: rec ? 'happy' : 'calm', moodR: rec ? 'happy' : 'calm',
      say: `${bits.join('，')}。亮珠 ${count} 颗，` + (rec ? `刷新纪录 ${ans} 🎉` : `没超过纪录 ${ans}。`),
    })
  }
  S({ line: 15, say: `所有手链都数过了，答案 = ${ans}。` })
  return steps
}
