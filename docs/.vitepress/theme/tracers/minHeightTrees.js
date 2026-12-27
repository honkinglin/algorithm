// Leetcode 310 · 最小高度树
// 故事：像剥洋葱：一层层摘掉叶子，最后剩下的一两个就是中心。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def findMinHeightTrees(self, n: int, edges: List[List[int]]) -> List[int]:
        if n == 1:
            return [0]
        g = [set() for _ in range(n)]
        for a, b in edges:
            g[a].add(b)
            g[b].add(a)
        leaves = [i for i in range(n) if len(g[i]) == 1]
        left = n
        while left > 2:
            left -= len(leaves)
            nxt = []
            for x in leaves:
                y = g[x].pop()
                g[y].remove(x)
                if len(g[y]) == 1:
                    nxt.append(y)
            leaves = nxt
        return leaves
`

export function trace({ edges = [] } = {}) {
  const E = Array.isArray(edges) ? edges : String(edges).split(/[;；]/).filter((s) => s.trim()).map((s) => (s.match(/\d+/g) || []).map(Number))
  const n = E.length + 1
  const bad = () => only([], T('给一棵树的边 a,b（分号分开），节点编号 0 到边数，最多 10 个节点。', 'Give the edges a,b of a tree, semicolon separated, on nodes 0..count, at most 10 nodes.'))
  if (n > 10 || E.some((e) => e.length !== 2 || e[0] === e[1] || !e.every((v) => v >= 0 && v < n))) return bad()
  const g = Array.from({ length: n }, () => new Set())
  for (const [a, b] of E) { g[a].add(b); g[b].add(a) }
  const kids = Array.from({ length: n }, () => [])
  const seen = new Set([0])
  const q = [0]
  while (q.length) { const x = q.shift(); for (const y of [...g[x]].sort((a, b) => a - b)) if (!seen.has(y)) { seen.add(y); kids[x].push(y); q.push(y) } }
  if (seen.size !== n) return bad()
  const { steps, snap } = makeRecorder([])
  const gone = new Set()
  const S = (marks, o) => snap({ cells: [], tree: { nodes: kids.map((c, i) => ({ v: i, c: [...c] })), root: 0, marks: { ...Object.fromEntries([...gone].map((i) => [i, 'drop'])), ...marks } }, ...o })
  const mark = (ids, kind) => Object.fromEntries(ids.map((i) => [i, kind]))
  if (n === 1) {
    S({ 0: 'add' }, { line: [3, 4], speaker: 'K', say: T('只有一个节点。答案 = [0]。', 'There is a single node. Answer = [0].') })
    return steps
  }
  let leaves = [...Array(n).keys()].filter((i) => g[i].size === 1)
  let left = n
  S(mark(leaves, 'probe'), { line: [9, 10], speaker: 'K', say: T(`叶子（只连一条边）是 ${leaves.join('、')}。画成以 0 为顶只是为了好看。`, `The leaves, with a single edge, are ${leaves.join(', ')}. Drawing 0 on top is only for display.`) })
  while (left > 2) {
    left -= leaves.length
    const nxt = []
    const cut = [...leaves]
    for (const x of leaves) {
      const y = [...g[x]][0]
      g[x].delete(y)
      g[y].delete(x)
      gone.add(x)
      if (g[y].size === 1) nxt.push(y)
    }
    leaves = nxt
    S(mark(leaves, 'probe'), { line: [12, 14, 15, 16, 17, 18, 19], speaker: 'K', say: T(`摘掉 ${cut.join('、')}，还剩 ${left} 个；新的叶子是 ${leaves.join('、')}。`, `Remove ${cut.join(', ')}, leaving ${left}; the new leaves are ${leaves.join(', ')}.`) })
  }
  const ans = [...leaves].sort((a, b) => a - b)
  S(mark(ans, 'add'), { line: 20, speaker: 'K', mood: 'happy', say: T(`剩下的就是中心。答案 = [${ans.join(',')}]。`, `What remains is the centre. Answer = [${ans.join(',')}].`) })
  return steps
}
