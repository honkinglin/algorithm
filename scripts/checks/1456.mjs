import { rnd, str } from './_gen.mjs'
export default {
  page: 'docs/zh/sliding-window/1456.md', tracer: 'maxVowels', fn: 'maxVowels', args: ['s', 'k'],
  gen: () => { const s = str('abcdeiou', 1 + rnd(10)); return { s, k: 1 + rnd(s.length) } },
  brute: ({ s, k }) => { let b = 0; for (let i = 0; i + k <= s.length; i++) b = Math.max(b, [...s.slice(i, i + k)].filter((c) => 'aeiou'.includes(c)).length); return b },
}
