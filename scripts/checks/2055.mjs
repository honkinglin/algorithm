import { rnd, str } from './_gen.mjs'
export default {
  page: 'docs/zh/prefix-sum/2055.md', tracer: 'platesBetweenCandles', fn: 'platesBetweenCandles', args: ['s', 'queries'],
  gen: () => {
    const s = str('**|', 2 + rnd(10))
    const queries = Array.from({ length: 1 + rnd(3) }, () => { const l = rnd(s.length); return [l, l + rnd(s.length - l)] })
    return { s, queries }
  },
  brute: ({ s, queries }) => queries.map(([l, r]) => { let c = 0; for (let i = l; i <= r; i++) if (s[i] === '*') { let a = false, b = false; for (let j = l; j < i; j++) if (s[j] === '|') a = true; for (let j = i + 1; j <= r; j++) if (s[j] === '|') b = true; if (a && b) c++ } return c }),
}
