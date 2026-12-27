// Leetcode 743 · 网络延迟时间
// 故事：消息从起点往外传：永远先处理最早到达的那一个。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def networkDelayTime(self, times: List[List[int]], n: int, k: int) -> int:
        g = defaultdict(list)
        for u, v, w in times:
            g[u].append((v, w))
        dist = {}
        heap = [(0, k)]
        while heap:
            d, u = heapq.heappop(heap)
            if u in dist:
                continue
            dist[u] = d
            for v, w in g[u]:
                if v not in dist:
                    heapq.heappush(heap, (d + w, v))
        return max(dist.values()) if len(dist) == n else -1
`

export function trace({ times = [], n = 1, k = 1 } = {}) {
  const E = Array.isArray(times) ? times : String(times).split(/[;；]/).filter((s) => s.trim()).map((s) => (s.match(/\d+/g) || []).map(Number))
  if (!Number.isInteger(n) || n < 1 || n > 8 || !(k >= 1 && k <= n) || E.length > 12 || E.some((e) => e.length !== 3 || !(e[0] >= 1 && e[0] <= n && e[1] >= 1 && e[1] <= n && e[2] >= 0))) return only([], T('n 取 1 到 8，k 在 1 到 n 之间；边写成 起,终,耗时（分号分开，最多 12 条）。', 'n is 1 to 8 and k is between 1 and n; write edges as from,to,time (semicolon separated, at most 12).'))
  const { steps, snap } = makeRecorder([])
  const dist = new Map()
  const heap = [[0, k]]
  const nodes = Array.from({ length: n }, (_, i) => i + 1)
  const S = (cur, hot, o) => snap({ cells: [], table: { cols: nodes, rows: [{ label: 'dist', cells: nodes.map((v) => (dist.has(v) ? String(dist.get(v)) : '')), marks: Object.fromEntries(nodes.map((v, i) => [i, v === cur ? 'probe' : hot.includes(v) ? 'warn' : dist.has(v) ? 'add' : null]).filter((e) => e[1])) }] }, stack: { items: [...heap].sort((a, b) => a[0] - b[0] || a[1] - b[1]).map(([d, v]) => `${d}→${v}`), type: 'queue', label: T('堆（时间→节点）', 'heap (time→node)') }, ...o })
  S(null, [], { line: [6, 7], speaker: 'K', say: T(`消息在时刻 0 从节点 ${k} 发出。`, `The signal leaves node ${k} at time 0.`) })
  while (heap.length) {
    heap.sort((a, b) => a[0] - b[0] || a[1] - b[1])
    const [d, u] = heap.shift()
    if (dist.has(u)) {
      S(u, [], { line: [9, 10, 11], speaker: 'K', say: T(`取出 ${d}→${u}：节点 ${u} 早就收到了，丢掉。`, `Pop ${d}→${u}: node ${u} already received it, so discard.`) })
      continue
    }
    dist.set(u, d)
    const next = E.filter((e) => e[0] === u && !dist.has(e[1]))
    for (const [, v, w] of next) heap.push([d + w, v])
    S(u, next.map((e) => e[1]), { line: [9, 12, 13, 14, 15], speaker: 'K', say: T(`节点 ${u} 在时刻 ${d} 收到${next.length ? `，再发给 ${next.map((e) => e[1]).join('、')}` : ''}。`, `Node ${u} receives at time ${d}${next.length ? ` and forwards to ${next.map((e) => e[1]).join(', ')}` : ''}.`) })
  }
  const out = dist.size === n ? Math.max(...dist.values()) : -1
  S(null, [], { line: 16, speaker: 'K', mood: out < 0 ? 'surprised' : 'happy', say: out < 0 ? T('有节点永远收不到。答案 = -1。', 'Some node never receives it. Answer = -1.') : T(`最后收到的时刻。答案 = ${out}。`, `The time the last node receives it. Answer = ${out}.`) })
  return steps
}
