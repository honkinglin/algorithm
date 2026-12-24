import { rnd } from './_gen.mjs'
const unit = (b) => { const u = []; for (let i = 0; i < 9; i++) { u.push(b[i], b.map((r) => r[i]), Array.from({ length: 9 }, (_, k) => b[3 * Math.floor(i / 3) + Math.floor(k / 3)][3 * (i % 3) + (k % 3)])) } return u }
export default {
  page: 'docs/zh/matrix/36.md', tracer: 'isValidSudoku', fn: 'isValidSudoku', args: ['board'],
  gen: () => { const board = Array.from({ length: 9 }, () => Array(9).fill('.')); for (let n = rnd(16); n > 0; n--) board[rnd(9)][rnd(9)] = String(1 + rnd(9)); return { board } },
  brute: ({ board }) => unit(board).every((u) => { const d = u.filter((x) => x !== '.'); return new Set(d).size === d.length }),
}
