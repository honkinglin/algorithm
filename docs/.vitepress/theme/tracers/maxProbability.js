// Leetcode 1514 · 概率最大的路径
// 故事：每条路有一个成功率，一路相乘：每次先从目前最有把握的地点往外走。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def maxProbability(self, n: int, edges: List[List[int]], succProb: List[float], start_node: int, end_node: int) -> float:
        graph = [[] for _ in range(n)]
        for (a, b), p in zip(edges, succProb):
            graph[a].append((b, p))
            graph[b].append((a, p))
        best = [0.0] * n
        best[start_node] = 1.0
        heap = [(-1.0, start_node)]
        while heap:
            p, u = heapq.heappop(heap)
            p = -p
            if u == end_node:
                return p
            if p < best[u]:
                continue
            for v, w in graph[u]:
                if p * w > best[v]:
                    best[v] = p * w
                    heapq.heappush(heap, (-best[v], v))
        return 0.0
`

const pairs = (v) => (Array.isArray(v) ? v : String(v ?? '').split(/[;；]/).map((r) => (r.match(/\d+/g) || []).map(Number)).filter((r) => r.length))
const nums = (v) => (Array.isArray(v) ? v : String(v ?? '').split(/[,;，；\s]+/).filter(Boolean).map(Number))
const fmt = (x) => String(Math.round(x * 1e5) / 1e5)

export function trace({ n = 2, edges = [], succProb = [], start_node = 0, end_node = 1 } = {}) {
  const E = pairs(edges)
  const P = nums(succProb)
  const inR = (x) => x >= 0 && x < n
  if (n < 2 || n > 6 || !E.length || E.length > 8 || P.length !== E.length || P.some((p) => !(p >= 0 && p <= 1)) || E.some((e) => e.length !== 2 || !inR(e[0]) || !inR(e[1]) || e[0] === e[1]) || !inR(start_node) || !inR(end_node) || start_node === end_node) return only([], T('n 取 2 到 6，edges 写成 0,1;1,2（最多 8 条），succProb 个数相同且在 0 到 1 之间，起点终点不同。', 'n is 2 to 6, edges look like 0,1;1,2 (at most 8), succProb has one value in 0..1 per edge, and start differs from end.'))
  const { steps, snap } = makeRecorder([])
  const graph = Array.from({ length: n }, () => [])
  E.forEach(([a, b], i) => { graph[a].push([b, P[i]]); graph[b].push([a, P[i]]) })
  const best = Array(n).fill(0)
  best[start_node] = 1
  const heap = [[1, start_node]]
  const S = (hot, o) => snap({ cells: [], table: { cols: best.map((_, i) => i), rows: [{ label: T('最大概率', 'best'), cells: best.map(fmt), marks: hot === null ? {} : { [hot]: 'probe' } }] }, stack: { type: 'queue', items: heap.map(([p, u]) => `${u}:${fmt(p)}`), label: T('待扩展', 'frontier') }, vars: [{ name: 'edges', value: E.map((e, i) => `${e[0]}-${e[1]}:${P[i]}`).join(' ') }], ...o })
  S(start_node, { line: [3, 4, 5, 6, 7, 8, 9], speaker: 'K', say: T(`从 ${start_node} 到 ${end_node}。起点的成功率是 1，其余先记 0。`, `Go from ${start_node} to ${end_node}. The start has probability 1 and the rest start at 0.`) })
  while (heap.length) {
    heap.sort((a, b) => b[0] - a[0] || a[1] - b[1])
    const [p, u] = heap.shift()
    if (u === end_node) {
      const out = fmt(p)
      S(u, { line: [13, 14], speaker: 'K', mood: 'happy', say: T(`终点第一次被取出，这就是最大概率。答案 = ${out}。`, `The end is popped, so this is the best probability. Answer = ${out}.`) })
      return steps
    }
    if (p < best[u]) continue
    const up = []
    for (const [v, w] of graph[u]) {
      if (p * w > best[v]) { best[v] = p * w; heap.push([best[v], v]); up.push(v) }
    }
    S(u, { line: [11, 17, 18, 19, 20], speaker: 'K', say: T(`取出目前最有把握的 ${u}（${fmt(p)}）${up.length ? `，把 ${up.join('、')} 的概率提高了` : '，没有邻居能变得更好'}。`, `Take node ${u}, the most certain so far (${fmt(p)})${up.length ? `, improving ${up.join(', ')}` : '; no neighbour improves'}.`) })
  }
  S(null, { line: 21, speaker: 'K', mood: 'surprised', say: T('终点走不到。答案 = 0。', 'The end cannot be reached. Answer = 0.') })
  return steps
}
