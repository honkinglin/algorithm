// Leetcode 847 · 访问所有节点的最短路径
// 故事：带着「去过哪些地方」的清单出发：同一个地点，清单不同就算不同的状态。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def shortestPathLength(self, graph: List[List[int]]) -> int:
        n = len(graph)
        full = (1 << n) - 1
        q = deque((i, 1 << i, 0) for i in range(n))
        seen = {(i, 1 << i) for i in range(n)}
        while q:
            u, mask, d = q.popleft()
            if mask == full:
                return d
            for v in graph[u]:
                state = (v, mask | 1 << v)
                if state not in seen:
                    seen.add(state)
                    q.append((v, state[1], d + 1))
`

// 图写成 "1,2,3;0;0;0"（第 i 段是节点 i 的邻居）
const parse = (v) => (Array.isArray(v) ? v : String(v ?? '').split(/[;；]/).map((r) => (r.match(/\d+/g) || []).map(Number)))

function connected(g) {
  const seen = new Set([0])
  const st = [0]
  while (st.length) for (const v of g[st.pop()]) if (!seen.has(v)) { seen.add(v); st.push(v) }
  return seen.size === g.length
}

export function trace({ graph = [] } = {}) {
  const g = parse(graph)
  const n = g.length
  if (!n || n > 5 || g.some((r, i) => r.some((v) => v < 0 || v >= n || v === i || !g[v].includes(i))) || !connected(g)) return only([], T('图写成 1,2;0;0（第 i 段是节点 i 的邻居），最多 5 个节点，要连通且双向一致。', 'Write the graph like 1,2;0;0 (part i lists the neighbours of node i): at most 5 nodes, connected and symmetric.'))
  const { steps, snap } = makeRecorder([])
  const full = (1 << n) - 1
  const bits = (m) => Array.from({ length: n }, (_, i) => ((m >> i) & 1 ? i : null)).filter((x) => x !== null).join('')
  let layer = Array.from({ length: n }, (_, i) => [i, 1 << i])
  const seen = new Set(layer.map(([u, m]) => `${u},${m}`))
  const S = (o) => snap({ cells: [], table: { cols: g.map((_, i) => i), rows: [{ label: T('邻居', 'neighbours'), cells: g.map((r) => r.join(' ') || '-'), marks: {} }] }, stack: { type: 'queue', items: layer.slice(0, 6).map(([u, m]) => `${u}|{${bits(m)}}`).concat(layer.length > 6 ? [`+${layer.length - 6}`] : []), label: T('这一层', 'this layer') }, ...o })
  S({ line: [3, 4, 5, 6], speaker: 'K', say: T('状态 = (现在在哪, 去过哪些)。可以从任意节点出发，所以所有起点一起进队。', 'A state is (where you are, what you have visited). Any node may be the start, so all of them enter the queue together.') })
  let d = 0
  while (layer.length) {
    if (layer.some(([, m]) => m === full)) {
      S({ line: [8, 9, 10], speaker: 'K', mood: 'happy', say: T(`走 ${d} 步时出现了「全都去过」的状态。答案 = ${d}。`, `After ${d} step${d === 1 ? '' : 's'} a state has visited everything. Answer = ${d}.`) })
      return steps
    }
    const next = []
    for (const [u, m] of layer) {
      for (const v of g[u]) {
        const nm = m | (1 << v)
        const key = `${v},${nm}`
        if (!seen.has(key)) { seen.add(key); next.push([v, nm]) }
      }
    }
    d++
    layer = next
    S({ line: [11, 12, 13, 14, 15], speaker: 'K', say: T(`走到第 ${d} 步：新增 ${next.length} 个状态。同样的位置和清单只保留一次。`, `Step ${d}: ${next.length} new state${next.length === 1 ? '' : 's'}. Each position and visited set is kept only once.`) })
  }
  return steps
}
