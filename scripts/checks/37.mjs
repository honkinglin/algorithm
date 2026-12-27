import { rnd } from './_gen.mjs'
const fits = (g, r, c, x) => { for (let k = 0; k < 9; k++) if (g[r][k] === x || g[k][c] === x || g[r - (r % 3) + Math.floor(k / 3)][c - (c % 3) + (k % 3)] === x) return false; return true }
const solve = (g) => { const out = []; const go = () => { if (out.length > 1) return; for (let r = 0; r < 9; r++) for (let c = 0; c < 9; c++) if (g[r][c] === '.') { for (const x of '123456789') if (fits(g, r, c, x)) { g[r][c] = x; go(); g[r][c] = '.' } return } out.push(g.map((r) => [...r])) }; go(); return out }
export default {
  page: 'docs/zh/backtrack/37.md', tracer: 'sudokuSolver', fn: 'solveSudoku', args: ['board'], inplace: 0,
  // 打乱数字得到一个完整盘面，再挖掉几个格子，只保留唯一解的题
  gen: () => { for (;;) { const d = '123456789'.split('').sort(() => Math.random() - 0.5); const board = Array.from({ length: 9 }, (_, r) => Array.from({ length: 9 }, (_, c) => d[(3 * (r % 3) + Math.floor(r / 3) + c) % 9])); for (let n = 1 + rnd(8); n > 0; n--) board[rnd(9)][rnd(9)] = '.'; if (solve(board.map((r) => [...r])).length === 1) return { board } } },
  brute: ({ board }) => solve(board.map((r) => [...r]))[0],
}
