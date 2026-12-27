import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/grid-graph/417.md', tracer: 'pacificAtlantic', fn: 'pacificAtlantic', args: ['heights'], unordered: true,
  gen: () => { const m = 1 + rnd(5); const n = 1 + rnd(5); return { heights: Array.from({ length: m }, () => ints(n, 0, 4)) } },
  brute: ({ heights: h }) => {
    const out = []
    h.forEach((row, i) => row.forEach((_, j) => {
      const seen = new Set([`${i},${j}`]); const st = [[i, j]]; let p = false; let a = false
      while (st.length) {
        const [r, c] = st.pop()
        if (r === 0 || c === 0) p = true
        if (r === h.length - 1 || c === row.length - 1) a = true
        for (const [x, y] of [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]]) if (h[x]?.[y] !== undefined && h[x][y] <= h[r][c] && !seen.has(`${x},${y}`)) { seen.add(`${x},${y}`); st.push([x, y]) }
      }
      if (p && a) out.push([i, j])
    }))
    return out
  },
}
