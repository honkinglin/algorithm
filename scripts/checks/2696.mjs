import { rnd, str } from './_gen.mjs'
export default {
  page: 'docs/zh/stack/2696.md', tracer: 'minLength', fn: 'minLength', args: ['s'],
  gen: () => ({ s: str('ABCDE', 1 + rnd(11)) }),
  brute: ({ s }) => { let t = s; let prev; do { prev = t; t = t.replace('AB', '').replace('CD', '') } while (t !== prev); return t.length },
}
