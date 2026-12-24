// Leetcode 547 · 省份数量
// 故事：城市认亲：有路相连的并到同一个老大名下，最后数有几个老大。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def findCircleNum(self, isConnected: List[List[int]]) -> int:
        n = len(isConnected)
        parent = list(range(n))
        def find(x):
            while parent[x] != x:
                parent[x] = parent[parent[x]]
                x = parent[x]
            return x
        groups = n
        for i in range(n):
            for j in range(i + 1, n):
                if isConnected[i][j] and find(i) != find(j):
                    parent[find(i)] = find(j)
                    groups -= 1
        return groups
`

const parse = (v) => (Array.isArray(v) ? v : String(v ?? '').split(/[;；]/).map((r) => (r.match(/[01]/g) || []).map(Number)).filter((r) => r.length))

export function trace({ isConnected = [] } = {}) {
  const g = parse(isConnected)
  const n = g.length
  if (!n || n > 6 || g.some((r, i) => r.length !== n || r[i] !== 1 || r.some((v, j) => v !== g[j][i]))) return only([], T('输入对称的 0/1 方阵（对角线是 1，最多 6 个城市），用分号换行。', 'Enter a symmetric 0/1 matrix with 1s on the diagonal (at most 6 cities), rows separated by semicolons.'))
  const { steps, snap } = makeRecorder([])
  const parent = Array.from({ length: n }, (_, i) => i)
  const find = (x) => {
    while (parent[x] !== x) { parent[x] = parent[parent[x]]; x = parent[x] }
    return x
  }
  let groups = n
  const S = (hot, o) => snap({ cells: [], table: { cols: parent.map((_, i) => i), rows: [{ label: T('老大', 'root'), cells: parent.map((_, i) => String(find(i))), marks: Object.fromEntries(hot.map((i) => [i, 'probe'])) }] }, vars: [{ name: 'groups', value: groups }], ...o })
  S([], { line: [3, 4, 10], speaker: 'K', say: T(`${n} 个城市一开始各自为政，每个都是自己的老大。`, `${n} cit${n === 1 ? 'y starts' : 'ies start'} separately, each its own root.`) })
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      if (!g[i][j]) continue
      const a = find(i)
      const b = find(j)
      if (a === b) {
        S([i, j], { line: [13], speaker: 'K', say: T(`城市 ${i} 和 ${j} 有路，但老大已经相同，不用合并。`, `Cities ${i} and ${j} are linked but already share a root.`) })
      } else {
        parent[a] = b
        groups--
        S([i, j], { line: [13, 14, 15], speaker: 'K', mood: 'happy', say: T(`城市 ${i} 和 ${j} 有路：老大 ${a} 归到 ${b} 名下，省份减到 ${groups}。`, `Cities ${i} and ${j} are linked: root ${a} joins ${b}, leaving ${groups} province${groups === 1 ? '' : 's'}.`) })
      }
    }
  }
  S([], { line: 16, speaker: 'K', mood: 'happy', say: T(`剩下的老大个数就是省份数。答案 = ${groups}。`, `The number of remaining roots is the number of provinces. Answer = ${groups}.`) })
  return steps
}
