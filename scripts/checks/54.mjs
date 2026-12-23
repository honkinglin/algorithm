import { rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/matrix/54.md', tracer: 'spiralOrder', fn: 'spiralOrder', args: ['matrix'],
  gen: () => { const m = 1 + rnd(4); const n = 1 + rnd(5); return { matrix: Array.from({ length: m }, () => Array.from({ length: n }, () => rnd(19) - 9)) } },
  // 按方向走，撞墙或走过就右转
  brute: ({ matrix }) => { const m = matrix.length, n = matrix[0].length, seen = new Set(), d = [[0, 1], [1, 0], [0, -1], [-1, 0]], out = []; let r = 0, c = 0, k = 0; for (let t = 0; t < m * n; t++) { out.push(matrix[r][c]); seen.add(r + ',' + c); let [a, b] = [r + d[k][0], c + d[k][1]]; if (a < 0 || a >= m || b < 0 || b >= n || seen.has(a + ',' + b)) { k = (k + 1) % 4; [a, b] = [r + d[k][0], c + d[k][1]] } r = a; c = b } return out },
}
