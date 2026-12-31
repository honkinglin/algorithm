// Leetcode 133 · 克隆图
// 故事：照着朋友圈复制一个一模一样的，用登记本防止同一个人抄两次。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def cloneGraph(self, node: Optional['Node']) -> Optional['Node']:
        seen = {}

        def dfs(x):
            if x in seen:
                return seen[x]
            copy = Node(x.val)
            seen[x] = copy
            for y in x.neighbors:
                copy.neighbors.append(dfs(y))
            return copy

        return dfs(node) if node else None
`

// 邻接表："2,4;1,3;2,4;1,3" 表示节点 1 的邻居是 2、4，依此类推
function read(adj) {
  if (Array.isArray(adj)) return adj
  const s = String(adj).trim()
  return s === '' ? [] : s.split(';').map((p) => (p.match(/\d+/g) || []).map(Number))
}

export function trace({ adj = '' } = {}) {
  const g = read(adj)
  const n = g.length
  const ok = n <= 6 && g.every((ns, i) => ns.every((v) => v >= 1 && v <= n && v !== i + 1 && g[v - 1].includes(i + 1)) && new Set(ns).size === ns.length)
  const reach = new Set([1])
  if (ok) for (const u of reach) (g[u - 1] || []).forEach((v) => reach.add(v))
  if (!ok || (n && reach.size !== n)) return only([], T('请输入最多 6 个节点的连通无向图，例如 2,4;1,3;2,4;1,3。', 'Enter a connected undirected graph with at most 6 nodes, e.g. 2,4;1,3;2,4;1,3.'))
  const { steps, snap } = makeRecorder([])
  const copy = {}
  const path = []
  const table = (cur) => ({
    cols: [T('原图邻居', 'original'), T('副本邻居', 'copy')],
    rows: g.map((ns, i) => ({ label: String(i + 1), cells: [ns.join(' ') || ' ', copy[i + 1] ? copy[i + 1].join(' ') || ' ' : ''], marks: i + 1 === cur ? { 0: 'probe', 1: 'probe' } : copy[i + 1] ? { 1: 'add' } : {} })),
  })
  const S = (cur, o) => snap({ cells: [], table: table(cur), vars: [{ name: T('递归路径', 'path'), value: path.join(' → ') || '-' }], ...o })
  if (!n) {
    S(0, { line: 14, speaker: 'K', say: T('空图，直接返回空。答案 = []。', 'An empty graph returns nothing. Answer = [].') })
    return steps
  }
  S(0, { line: [3, 14], speaker: 'K', say: T('seen 是登记本：原节点 → 它的副本。从节点 1 出发。', 'seen maps each original node to its copy. Start at node 1.') })
  const dfs = (x) => {
    copy[x] = []
    path.push(x)
    S(x, { line: [8, 9], speaker: 'K', mood: 'happy', say: T(`第一次见到 ${x}：造一个副本并马上登记。`, `First visit to ${x}: create its copy and register it at once.`) })
    for (const y of g[x - 1]) {
      const known = !!copy[y]
      if (!known) dfs(y)
      copy[x].push(y)
      S(x, { line: known ? [6, 7, 11] : 11, speaker: 'K', say: known ? T(`${y} 登记过了，直接拿它的副本接到 ${x} 后面。`, `${y} is registered, so attach its existing copy to ${x}.`) : T(`${y} 抄完回来了，把它的副本接到 ${x} 后面。`, `Back from ${y}: attach its copy to ${x}.`) })
    }
    path.pop()
  }
  dfs(1)
  const out = g.map((_, i) => copy[i + 1])
  S(0, { line: 14, speaker: 'K', mood: 'happy', say: T(`整张图复制完成。答案 = ${JSON.stringify(out)}。`, `The whole graph is copied. Answer = ${JSON.stringify(out)}.`) })
  return steps
}
