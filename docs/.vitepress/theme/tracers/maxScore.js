// Leetcode 1423 · 可获得的最大点数
// 故事：从两头拿 k 张牌，等价于"中间留下连续的 n−k 张"。拿走的越多越好，留下的越少越好：
// 找总重最小的定长窗口（留下的），其余就是拿走的。
import { makeRecorder, win, only } from './_kit.js'

export const code = `class Solution:
    def maxScore(self, cardPoints: List[int], k: int) -> int:
        n = len(cardPoints)
        total = sum(cardPoints)
        size = n - k
        window_sum = sum(cardPoints[:size])
        min_sum = window_sum
        for i in range(size, n):
            window_sum += cardPoints[i] - cardPoints[i - size]
            min_sum = min(min_sum, window_sum)
        return total - min_sum
`

export function trace({ cardPoints = [], k = 1 } = {}) {
  const cells = cardPoints.map(String)
  const n = cardPoints.length
  if (!n) return only(cells, '请输入至少一个数字。')
  if (!(k >= 1 && k <= n)) return only(cells, `k 要在 1 到 ${n} 之间。`)
  const { steps, snap } = makeRecorder(cells)
  const total = cardPoints.reduce((a, b) => a + b, 0)
  const size = n - k
  let sum = cardPoints.slice(0, size).reduce((a, b) => a + b, 0)
  let min = sum
  let bestWin = win(0, size - 1)
  const taken = (l, r) => {
    const m = {}
    for (let i = 0; i < n; i++) if (i < l || i > r) m[i] = 'add'
    return m
  }
  const S = (l, r, o) =>
    snap({
      window: win(l, r), best: bestWin, marks: taken(l, r), left: size ? l : null, right: size ? r : null,
      vars: [{ name: 'total', value: total }, { name: 'window_sum（留下的）', value: sum }, { name: 'min_sum', value: min }, { name: '拿走的点数', value: total - sum }],
      ...o,
    })

  snap({ line: [3, 4, 5], say: `准备：要拿 ${k} 张，也就是中间留下连续的 ${size} 张。总点数 ${total}。想让拿走的最多，就要让留下的最少。` })
  S(0, size - 1, {
    line: [6, 7], speaker: 'R',
    say: size ? `先假设留下最前面 ${size} 张（第 0 到 ${size - 1} 张），留下的总重 ${sum}，拿走的是 ${total - sum}（绿色）。` : '要拿的数量正好等于总数，一张都不留，直接全拿走。',
  })

  for (let i = size; i < n; i++) {
    const out = cardPoints[i - size]
    const inn = cardPoints[i]
    sum += inn - out
    const rec = sum < min
    if (rec) { min = sum; bestWin = win(i - size + 1, i) }
    S(i - size + 1, i, {
      line: [8, 9, 10], speaker: 'R', mood: rec ? 'happy' : 'calm', moodR: rec ? 'happy' : 'calm',
      say: size
        ? `留下的窗口右移：加入 ${inn}，去掉 ${out}，留下的总重 ${sum}，拿走的是 ${total - sum}。` + (rec ? '留下的更少了，刷新纪录 🎉' : `没比最小纪录 ${min} 更小。`)
        : `没有留下的牌，拿走 ${total}。`,
    })
  }

  S(0, -1, { left: null, right: null, line: 11, window: bestWin, marks: bestWin ? taken(bestWin[0], bestWin[1]) : taken(0, -1), say: `留下的最小总重是 ${min}，所以最多能拿 ${total} − ${min}，答案 = ${total - min}。` })
  return steps
}
