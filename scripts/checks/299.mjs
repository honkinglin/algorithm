import { rnd, str } from './_gen.mjs'
export default {
  page: 'docs/zh/hash-table/299.md', tracer: 'bullsCows', fn: 'getHint', args: ['secret', 'guess'],
  gen: () => { const n = 1 + rnd(8); return { secret: str('0123', n), guess: str('0123', n) } },
  brute: ({ secret, guess }) => { const bulls = [...secret].filter((c, i) => c === guess[i]).length; const total = [...'0123456789'].reduce((s, d) => s + Math.min(secret.split(d).length - 1, guess.split(d).length - 1), 0); return `${bulls}A${total - bulls}B` },
}
