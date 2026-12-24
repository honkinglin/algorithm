// Leetcode 787 · K 站中转内最便宜的航班
// 故事：每一轮最多多坐一段飞机：最多中转 k 次，就做 k+1 轮。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def findCheapestPrice(self, n: int, flights: List[List[int]], src: int, dst: int, k: int) -> int:
        cost = [inf] * n
        cost[src] = 0
        for _ in range(k + 1):
            nxt = cost[:]
            for u, v, w in flights:
                if cost[u] + w < nxt[v]:
                    nxt[v] = cost[u] + w
            cost = nxt
        return cost[dst] if cost[dst] < inf else -1
`

const parse = (v) => (Array.isArray(v) ? v : String(v ?? '').split(/[;；]/).map((r) => (r.match(/\d+/g) || []).map(Number)).filter((r) => r.length))

export function trace({ n = 2, flights = [], src = 0, dst = 1, k = 0 } = {}) {
  const F = parse(flights)
  const inR = (x) => x >= 0 && x < n
  if (n < 2 || n > 6 || !F.length || F.length > 10 || F.some((f) => f.length !== 3 || !inR(f[0]) || !inR(f[1]) || f[0] === f[1] || f[2] < 1) || !inR(src) || !inR(dst) || src === dst || k < 0 || k > 5) return only([], T('n 取 2 到 6，flights 写成 起,终,价格;…（最多 10 条），src 和 dst 不同，k 取 0 到 5。', 'n is 2 to 6, flights look like from,to,price;... (at most 10), src differs from dst and k is 0 to 5.'))
  const { steps, snap } = makeRecorder([])
  let cost = Array(n).fill(Infinity)
  cost[src] = 0
  const show = (x) => (x === Infinity ? '∞' : String(x))
  const S = (changed, o) => snap({ cells: [], table: { cols: cost.map((_, i) => i), rows: [{ label: T('最低价', 'cheapest'), cells: cost.map(show), marks: Object.fromEntries(changed.map((i) => [i, 'add'])) }] }, vars: [{ name: 'flights', value: F.map((f) => `${f[0]}→${f[1]}:${f[2]}`).join(' ') }], ...o })
  S([src], { line: [3, 4], speaker: 'K', say: T(`只有出发城市 ${src} 的价格是 0。最多中转 ${k} 次，也就是最多坐 ${k + 1} 段。`, `Only the source ${src} costs 0. With at most ${k} stop${k === 1 ? '' : 's'} you may take up to ${k + 1} flight${k ? 's' : ''}.`) })
  for (let round = 1; round <= k + 1; round++) {
    const next = [...cost]
    const changed = []
    for (const [u, v, w] of F) {
      if (cost[u] + w < next[v]) { next[v] = cost[u] + w; if (!changed.includes(v)) changed.push(v) }
    }
    cost = next
    S(changed, { line: [5, 6, 7, 8, 9, 10], speaker: 'K', say: changed.length ? T(`第 ${round} 轮（最多 ${round} 段）：城市 ${changed.join('、')} 变便宜了。只用上一轮的价格来算。`, `Round ${round} (up to ${round} flight${round === 1 ? '' : 's'}): cities ${changed.join(', ')} got cheaper, using only last round's prices.`) : T(`第 ${round} 轮：没有任何城市变便宜。`, `Round ${round}: nothing got cheaper.`) })
  }
  const out = cost[dst] === Infinity ? -1 : cost[dst]
  S([dst], { line: 11, speaker: 'K', mood: out < 0 ? 'surprised' : 'happy', say: T(`看目的地 ${dst}。答案 = ${out}。`, `Look at destination ${dst}. Answer = ${out}.`) })
  return steps
}
