import { rnd, str } from './_gen.mjs'
export default {
  page: 'docs/zh/two-pointer/1750.md', tracer: 'minimumLength', fn: 'minimumLength', args: ['s'],
  gen: () => ({ s: str('abc', 1 + rnd(10)) }),
  brute: ({ s }) => {
    let c = s
    for (;;) {
      if (c.length < 2 || c[0] !== c.at(-1)) return c.length
      const ch = c[0]
      let l = 0, r = c.length - 1
      while (l <= r && c[l] === ch) l++
      while (l <= r && c[r] === ch) r--
      c = c.slice(l, r + 1)
    }
  },
}
