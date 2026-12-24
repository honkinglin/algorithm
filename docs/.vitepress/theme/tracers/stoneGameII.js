// Leetcode 1140 · 石子游戏 II
// 故事：每次从前面拿 1 到 2M 堆，拿得越多，对手下一步能拿的也越多。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def stoneGameII(self, piles: List[int]) -> int:
        n = len(piles)
        suf = [0] * (n + 1)
        for i in range(n - 1, -1, -1):
            suf[i] = suf[i + 1] + piles[i]
        @cache
        def best(i, m):
            if i + 2 * m >= n:
                return suf[i]
            return suf[i] - min(best(i + x, max(m, x)) for x in range(1, 2 * m + 1))
        return best(0, 1)
`

export function trace({ piles = [] } = {}) {
  const n = piles.length
  if (!n || n > 8 || piles.some((x) => x < 1)) return only(piles, T('请输入 1 到 8 个正整数。', 'Enter 1 to 8 positive integers.'))
  const suf = Array(n + 1).fill(0)
  for (let i = n - 1; i >= 0; i--) suf[i] = suf[i + 1] + piles[i]
  const { steps, snap } = makeRecorder(piles)
  const memo = new Map()
  const found = []
  const S = (i, o) => snap({ right: i, window: i === null ? null : [i, n - 1], stack: { type: 'queue', items: found.slice(-6), label: T('已算', 'solved') }, ...o })
  S(null, { line: [4, 5, 6], speaker: 'K', say: T(`剩下的石子总数固定，我拿到的 = 剩下的总数 - 对手拿到的。一开始 M = 1。`, `The remaining stones are fixed: what I get is the remainder minus what my opponent gets. M starts at 1.`) })
  const best = (i, m) => {
    const key = `${i},${m}`
    if (memo.has(key)) return memo.get(key)
    let v
    if (i + 2 * m >= n) {
      v = suf[i]
      memo.set(key, v)
      found.push(`i${i}M${m}:${v}`)
      if (steps.length < 38) S(i < n ? i : null, { line: [9, 10], speaker: 'K', say: T(`从下标 ${i} 开始、M = ${m}：剩下的 ${n - i} 堆能一次拿光，得 ${v}。`, `From index ${i} with M = ${m}: all ${n - i} remaining piles can be taken at once, ${v} stones.`) })
    } else {
      let low = Infinity
      let pick = 1
      for (let x = 1; x <= 2 * m; x++) {
        const c = best(i + x, Math.max(m, x))
        if (c < low) { low = c; pick = x }
      }
      v = suf[i] - low
      memo.set(key, v)
      found.push(`i${i}M${m}:${v}`)
      if (steps.length < 38) S(i, { line: [11], speaker: 'K', say: T(`下标 ${i}、M = ${m}：拿 ${pick} 堆最好，对手只能得 ${low}，我得 ${suf[i]} - ${low} = ${v}。`, `Index ${i}, M = ${m}: taking ${pick} is best; the opponent gets only ${low}, so I get ${suf[i]} - ${low} = ${v}.`) })
    }
    return v
  }
  const out = best(0, 1)
  S(0, { line: 12, speaker: 'K', mood: 'happy', say: T(`先手从头开始最多拿到的数量。答案 = ${out}。`, `The most the first player can get from the start. Answer = ${out}.`) })
  return steps
}
