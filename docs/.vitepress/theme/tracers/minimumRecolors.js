// Leetcode 2379 · 得到 K 个黑块的最少涂色次数
// 故事：定长手链（长度 k）。窗口里有几块白色，就要涂几次。找「白块最少」的那一段。
import { makeRecorder, only } from './_kit.js'

export const code = `class Solution:
    def minimumRecolors(self, blocks: str, k: int) -> int:
        white = 0
        for i in range(k):
            if blocks[i] == 'W':
                white += 1
        ans = white
        for i in range(k, len(blocks)):
            if blocks[i - k] == 'W':
                white -= 1
            if blocks[i] == 'W':
                white += 1
            ans = min(ans, white)
        return ans
`

export function trace({ blocks = '', k = 1 } = {}) {
  const cells = [...blocks.toUpperCase()].filter((c) => c === 'W' || c === 'B')
  if (!cells.length) return only(cells, '请输入由 W 和 B 组成的字符串。')
  if (!(k >= 1 && k <= cells.length)) return only(cells, `k 要在 1 到 ${cells.length} 之间。`)
  const { steps, snap } = makeRecorder(cells)
  let white = 0
  let ans = 0
  const paint = (l, r) => {
    const m = {}
    for (let i = l; i <= r; i++) m[i] = cells[i] === 'W' ? 'warn' : 'add'
    return m
  }
  const S = (o) => snap({ vars: [{ name: 'white', value: white }, { name: 'ans', value: ans }], ...o })

  snap({ line: 3, say: `准备：找一段长 ${k} 的连续块，让它全变黑。窗口里有几块白色（W），就要涂几次。` })
  for (let i = 0; i < k; i++) if (cells[i] === 'W') white++
  ans = white
  S({
    line: [4, 5, 6, 7], window: [0, k - 1], left: 0, right: k - 1, marks: paint(0, k - 1),
    speaker: 'R', say: `先看前 ${k} 块：白块 ${white} 块，涂 ${white} 次就能变全黑。ans = ${ans}。`,
  })
  for (let i = k; i < cells.length; i++) {
    const out = cells[i - k]
    const inn = cells[i]
    if (out === 'W') white--
    if (inn === 'W') white++
    const rec = white < ans
    ans = Math.min(ans, white)
    S({
      line: [8, 9, 10, 11, 12, 13], window: [i - k + 1, i], left: i - k + 1, right: i, marks: { ...paint(i - k + 1, i), [i - k]: 'drop' },
      speaker: 'R', mood: rec ? 'happy' : 'calm', moodR: rec ? 'happy' : 'calm',
      say: `小L 放掉 ${out}，小R 纳入 ${inn}，窗口里白块 ${white} 块。` + (rec ? `更少了，刷新纪录 ${ans} 🎉` : `没比纪录 ${ans} 更少。`),
    })
  }
  S({ line: 14, say: `所有窗口都看过了，最少涂 ${ans} 次，答案 = ${ans}。` })
  return steps
}
