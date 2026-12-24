import { rnd, str } from './_gen.mjs'
export default {
  page: 'docs/zh/stack/1209.md', tracer: 'removeAdjacentK', fn: 'removeDuplicates', args: ['s', 'k'],
  gen: () => ({ s: str('ab', 1 + rnd(12)), k: 2 + rnd(3) }),
  brute: ({ s, k }) => { const re = new RegExp(`(.)\\1{${k - 1}}`); while (re.test(s)) s = s.replace(re, ''); return s },
  valid: ({ s, k }, got) => { const re = new RegExp(`(.)\\1{${k - 1}}`); while (re.test(s)) s = s.replace(re, ''); return String(got).replace(/"/g, '') === s },
}
