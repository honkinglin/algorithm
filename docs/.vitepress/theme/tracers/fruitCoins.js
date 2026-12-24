// Leetcode 2944 · 购买水果需要的最少金币数
// 故事：买第 i 个水果送后面 i 个：从最后往前想，下一次付钱的位置只能在赠送范围之后紧接着。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def minimumCoins(self, prices: List[int]) -> int:
        n = len(prices)
        q = deque([(n + 1, 0)])
        for i in range(n, 0, -1):
            while q[0][0] > 2 * i + 1:
                q.popleft()
            cost = prices[i - 1] + q[0][1]
            while q and q[-1][1] >= cost:
                q.pop()
            q.append((i, cost))
        return q[-1][1]
`

export function trace({ prices = [] } = {}) {
  const n = prices.length
  if (!n || n > 10 || prices.some((x) => x < 1)) return only(prices, T('请输入 1 到 10 个正整数价格。', 'Enter 1 to 10 positive prices.'))
  const { steps, snap } = makeRecorder(prices)
  const q = [[n + 1, 0]]
  const f = []
  const S = (i, o) => snap({ right: i === null ? null : i - 1, stack: { type: 'queue', items: q.map(([j, c]) => `${j}:${c}`), label: T('下一次买', 'next buy') }, ...o })
  S(null, { line: [3, 4], speaker: 'K', say: T(`f(i) = 决定买第 i 个时，从它开始到结尾的最少花费。第 ${n + 1} 个（没有水果了）花费 0。`, `f(i) is the least cost from fruit i on, given you buy it. Position ${n + 1}, past the end, costs 0.`) })
  for (let i = n; i >= 1; i--) {
    while (q[0][0] > 2 * i + 1) q.shift()
    const [j, c] = q[0]
    const cost = prices[i - 1] + c
    f[i] = cost
    while (q.length && q[q.length - 1][1] >= cost) q.pop()
    q.push([i, cost])
    S(i, { line: [6, 7, 8, 9, 10, 11], speaker: 'K', say: T(`买第 ${i} 个（送后面 ${i} 个），下一次最划算在第 ${j} 个买：${prices[i - 1]} + ${c} = ${cost}。`, `Buy fruit ${i} (the next ${i} are free); the best next purchase is at ${j}: ${prices[i - 1]} + ${c} = ${cost}.`) })
  }
  S(1, { line: 12, speaker: 'K', mood: 'happy', say: T(`第 1 个必须买。答案 = ${f[1]}。`, `Fruit 1 must be bought. Answer = ${f[1]}.`) })
  return steps
}
