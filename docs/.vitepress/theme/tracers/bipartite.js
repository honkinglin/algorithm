// Leetcode 785 · 判断二分图
// 故事：给朋友圈分两队，相邻的人必须穿不同颜色的队服。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def isBipartite(self, graph: List[List[int]]) -> bool:
        color = {}
        for s in range(len(graph)):
            if s in color:
                continue
            color[s] = 0
            q = [s]
            for u in q:
                for v in graph[u]:
                    if v not in color:
                        color[v] = 1 - color[u]
                        q.append(v)
                    elif color[v] == color[u]:
                        return False
        return True
`

// 输入：邻接表（数组的数组），或 "1,3;0,2;1,3;0,2"，分号分隔各节点，没有邻居写 -
const parseGraph = (g) => (Array.isArray(g) ? g : String(g).split(';').map((r) => (r.match(/\d+/g) || []).map(Number)))

export function trace({ graph = '' } = {}) {
  const g = parseGraph(graph)
  const n = g.length
  const ok = n > 0 && n <= 8 && g.every((nb, u) => nb.every((v) => Number.isInteger(v) && v >= 0 && v < n && v !== u && g[v].includes(u)))
  if (!ok) return only([], T('最多 8 个节点；第 i 段写节点 i 的邻居，用分号分段，边要两边都写。', 'At most 8 nodes; segment i lists the neighbors of node i, separated by semicolons, with each edge listed on both ends.'))
  const { steps, snap } = makeRecorder([])
  const color = Array(n).fill(null)
  const names = [T('红', 'red'), T('蓝', 'blue')]
  const S = (cur, other, kind, o) => snap({
    cells: [],
    table: {
      cols: Array.from({ length: n }, (_, i) => i),
      rows: [
        { label: T('邻居', 'neighbors'), cells: g.map((nb) => nb.join(' ') || '-'), marks: {} },
        { label: T('颜色', 'color'), cells: color.map((c) => (c === null ? '·' : names[c])), marks: { ...(cur === null ? {} : { [cur]: 'probe' }), ...(other === null ? {} : { [other]: kind }) } },
      ],
    },
    ...o,
  })
  S(null, null, null, { line: 3, speaker: 'K', say: T('从一个节点开始染红色，邻居染蓝色，邻居的邻居染红色……', 'Color a start node red, its neighbors blue, their neighbors red, and so on.') })
  for (let s = 0; s < n; s++) {
    if (color[s] !== null) continue
    color[s] = 0
    const q = [s]
    S(s, null, null, { line: [7, 8], speaker: 'K', say: T(`节点 ${s} 还没染色，作为新的起点染红。`, `Node ${s} is uncolored: start here in red.`) })
    for (let h = 0; h < q.length; h++) {
      const u = q[h]
      for (const v of g[u]) {
        if (color[v] === null) {
          color[v] = 1 - color[u]
          q.push(v)
          S(u, v, 'add', { line: [11, 12, 13], speaker: 'K', say: T(`${u} 是${names[color[u]]}色，邻居 ${v} 染${names[color[v]]}色。`, `${u} is ${names[color[u]]}, so neighbor ${v} becomes ${names[color[v]]}.`) })
        } else if (color[v] === color[u]) {
          S(u, v, 'conflict', { line: [14, 15], speaker: 'K', mood: 'surprised', say: T(`${u} 和 ${v} 相邻却同色，分不成两队。答案 = false。`, `${u} and ${v} are adjacent yet share a color. Answer = false.`) })
          return steps
        }
      }
    }
  }
  S(null, null, null, { line: 16, speaker: 'K', mood: 'happy', say: T('每条边两端颜色都不同。答案 = true。', 'Every edge joins different colors. Answer = true.') })
  return steps
}
