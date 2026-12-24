import { rnd, str } from './_gen.mjs'
const sub = (w, s) => { let i = 0; for (const c of s) if (c === w[i]) i++; return i === w.length }
export default {
  page: 'docs/zh/two-pointer/2486.md', tracer: 'appendCharacters', fn: 'appendCharacters', args: ['s', 't'],
  gen: () => ({ s: str('abc', 1 + rnd(10)), t: str('abc', 1 + rnd(6)) }),
  brute: ({ s, t }) => { let k = 0; while (!sub(t.slice(0, t.length - k), s)) k++; return k },
}
