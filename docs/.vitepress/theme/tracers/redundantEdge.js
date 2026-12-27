// Leetcode 684 · 冗余连接
// 故事：交朋友认老大：两个人老大已经相同，这根线就是多余的。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def findRedundantConnection(self, edges: List[List[int]]) -> List[int]:
        parent = list(range(len(edges) + 1))
        def find(x):
            while parent[x] != x:
                parent[x] = parent[parent[x]]
                x = parent[x]
            return x
        for a, b in edges:
            ra, rb = find(a), find(b)
            if ra == rb:
                return [a, b]
            parent[ra] = rb
`

export function trace({ edges = [] } = {}) {
  const E = Array.isArray(edges) ? edges : String(edges).split(/[;；]/).filter((s) => s.trim()).map((s) => (s.match(/\d+/g) || []).map(Number))
  const n = E.length
  const parent = Array.from({ length: n + 1 }, (_, i) => i)
  const root = (p, x) => { while (p[x] !== x) x = p[x]; return x }
  const ok = () => {
    if (n < 3 || n > 8 || E.some((e) => e.length !== 2 || e[0] === e[1] || !e.every((v) => v >= 1 && v <= n))) return false
    if (new Set(E.map((e) => [...e].sort().join())).size !== n) return false
    const p = [...parent]
    let extra = 0
    for (const [a, b] of E) { const x = root(p, a); const y = root(p, b); if (x === y) extra++; else p[x] = y }
    return extra === 1
  }
  if (!ok()) return only([], T('给 3 到 8 条边 a,b（分号分开），节点是 1 到边数，整张图是一棵树多加一条边。', 'Give 3 to 8 edges a,b (semicolon separated) on nodes 1..count, forming a tree plus one extra edge.'))
  const { steps, snap } = makeRecorder([])
  const S = (hot, o) => snap({ cells: [], table: { cols: parent.slice(1).map((_, i) => i + 1), rows: [{ label: 'parent', cells: parent.slice(1).map(String), marks: Object.fromEntries(Object.entries(hot).map(([k, v]) => [k - 1, v])) }] }, ...o })
  S({}, { line: [3], speaker: 'K', say: T('一开始每个节点自己当老大（列标题是节点号）。', 'At first every node is its own parent (the column header is the node).') })
  const find = (x) => { while (parent[x] !== x) { parent[x] = parent[parent[x]]; x = parent[x] } return x }
  for (const [a, b] of E) {
    const ra = find(a)
    const rb = find(b)
    if (ra === rb) {
      S({ [a]: 'conflict', [b]: 'conflict' }, { line: [10, 11, 12], speaker: 'K', mood: 'surprised', say: T(`边 ${a}-${b}：两边的老大都是 ${ra}，早就连通了。答案 = [${a},${b}]。`, `Edge ${a}-${b}: both roots are ${ra}, already connected. Answer = [${a},${b}].`) })
      break
    }
    parent[ra] = rb
    S({ [ra]: 'add', [rb]: 'probe' }, { line: [10, 13], speaker: 'K', say: T(`边 ${a}-${b}：老大分别是 ${ra} 和 ${rb}，让 ${ra} 认 ${rb} 做老大。`, `Edge ${a}-${b}: roots ${ra} and ${rb}, so ${ra} now points to ${rb}.`) })
  }
  return steps
}
