// Leetcode 279 · 完全平方数
// 故事：用正方形地砖铺出面积 n，想用最少的块数。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def numSquares(self, n: int) -> int:
        dp = [0] + [n] * n
        for i in range(1, n + 1):
            j = 1
            while j * j <= i:
                dp[i] = min(dp[i], dp[i - j * j] + 1)
                j += 1
        return dp[n]
`

export function trace({ n = 0 } = {}) {
  if (n < 1 || n > 16) return only([], T('请输入 1 到 16 之间的整数。', 'Enter an integer from 1 to 16.'))
  const { steps, snap } = makeRecorder([])
  const dp = [0, ...Array(n).fill(n)]
  const S = (i, o, from = null) => snap({ cells: dp.map((v, k) => (k <= i ? String(v) : '?')), pointers: [{ name: 'i', index: i }], marks: { [i]: 'probe', ...(from === null ? {} : { [from]: 'warn' }) }, vars: [{ name: 'i', value: i }], ...o })
  S(0, { line: 3, speaker: 'K', say: T('dp[i] 表示凑出面积 i 最少要几块正方形。面积 0 不需要砖。', 'dp[i] is the fewest squares that make area i. Area 0 needs none.') })
  for (let i = 1; i <= n; i++) {
    let from = 0
    let side = 1
    const options = []
    for (let j = 1; j * j <= i; j++) {
      const c = dp[i - j * j] + 1
      options.push(T(`${j}×${j} 要 ${c} 块`, `${j}x${j} gives ${c}`))
      if (c < dp[i] || j === 1) {
        dp[i] = Math.min(dp[i], c)
        from = i - j * j
        side = j
      }
    }
    S(i, { line: [6, 7, 8], speaker: 'K', say: T(`面积 ${i}：最后一块可以是 ${options.join('，')}。选 ${side}×${side}，dp[${i}] = ${dp[i]}。`, `Area ${i}: for the last tile, ${options.join(', ')}. Pick ${side}x${side}, so dp[${i}] = ${dp[i]}.`) }, from)
  }
  S(n, { line: 9, speaker: 'K', mood: 'happy', say: T(`表填完了。答案 = ${dp[n]}。`, `The table is full. Answer = ${dp[n]}.`) })
  return steps
}
