// Leetcode 733 · 图像渲染
// 故事：油漆桶：从点下去的那格开始，把连在一起的同色格子全部换色。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

// 网格画成 TableStage
const toGrid = (v) => (Array.isArray(v) ? v.map((r) => r.map(Number)) : String(v ?? '').split(/[;；|/]/).map((r) => (r.match(/\d/g) || []).map(Number)).filter((r) => r.length))
const gridTable = (g, mark) => ({ cols: g[0].map((_, j) => j), rows: g.map((r, i) => ({ label: String(i), cells: r.map(String), marks: Object.fromEntries(r.map((_, j) => [j, mark(i, j)]).filter((e) => e[1])) })) })

export const code = `class Solution:
    def floodFill(self, image: List[List[int]], sr: int, sc: int, color: int) -> List[List[int]]:
        old = image[sr][sc]
        if old == color:
            return image
        stack = [(sr, sc)]
        image[sr][sc] = color
        while stack:
            r, c = stack.pop()
            for x, y in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
                if 0 <= x < len(image) and 0 <= y < len(image[0]) and image[x][y] == old:
                    image[x][y] = color
                    stack.append((x, y))
        return image
`

export function trace({ image = [], sr = 0, sc = 0, color = 0 } = {}) {
  const g = toGrid(image).map((r) => [...r])
  const m = g.length
  const n = g[0]?.length ?? 0
  if (!n || m > 5 || n > 6 || g.some((r) => r.length !== n) || sr < 0 || sr >= m || sc < 0 || sc >= n || color < 0 || color > 9) return only([], T('输入矩形网格（最多 5 行 6 列），起点要在网格内，color 取 0 到 9。', 'Enter a rectangular grid of at most 5 by 6 with the start inside it; color is 0 to 9.'))
  const { steps, snap } = makeRecorder([])
  const painted = new Set()
  const S = (hot, o) => snap({ cells: [], table: gridTable(g, (r, c) => (hot && hot[0] === r && hot[1] === c ? 'probe' : painted.has(`${r},${c}`) ? 'add' : null)), ...o })
  const old = g[sr][sc]
  S([sr, sc], { line: 3, speaker: 'K', say: T(`点的是 (${sr},${sc})，原来的颜色是 ${old}，要换成 ${color}。`, `You click (${sr},${sc}); its color is ${old} and should become ${color}.`) })
  const out = () => JSON.stringify(g)
  if (old === color) {
    S(null, { line: [4, 5], speaker: 'K', mood: 'happy', say: T(`颜色本来就一样，什么都不用做。答案 = ${out()}。`, `It already has that color, so nothing changes. Answer = ${out()}.`) })
    return steps
  }
  const st = [[sr, sc]]
  g[sr][sc] = color
  painted.add(`${sr},${sc}`)
  S([sr, sc], { line: [6, 7], speaker: 'K', say: T('先把起点染上，进栈。', 'Paint the start and push it.') })
  while (st.length) {
    const [r, c] = st.pop()
    let added = 0
    for (const [x, y] of [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]]) {
      if (x >= 0 && x < m && y >= 0 && y < n && g[x][y] === old) { g[x][y] = color; painted.add(`${x},${y}`); st.push([x, y]); added++ }
    }
    if (added) S([r, c], { line: [9, 10, 11, 12, 13], speaker: 'K', say: T(`看 (${r},${c}) 的四周：又染了 ${added} 个原色邻居。`, `Look around (${r},${c}): paint ${added} more neighbor${added === 1 ? '' : 's'} of the old color.`) })
  }
  S(null, { line: 14, speaker: 'K', mood: 'happy', say: T(`连通的同色区域都换好了。答案 = ${out()}。`, `The connected region is repainted. Answer = ${out()}.`) })
  return steps
}
