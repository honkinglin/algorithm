import { rnd, str } from './_gen.mjs'
export default {
  page: 'docs/zh/stack/921.md', tracer: 'minAddToMakeValid', fn: 'minAddToMakeValid', args: ['s'],
  gen: () => ({ s: str('()', 1 + rnd(11)) }),
  brute: ({ s }) => { let open = 0; let add = 0; for (const c of s) { if (c === '(') open++; else if (open) open--; else add++ } return add + open },
}
