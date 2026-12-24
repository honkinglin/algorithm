import { rnd, str } from './_gen.mjs'
export default {
  page: 'docs/zh/string/648.md', tracer: 'replaceWords', fn: 'replaceWords', args: ['dictionary', 'sentence'],
  gen: () => ({ dictionary: Array.from({ length: 1 + rnd(5) }, () => str('abc', 1 + rnd(3))), sentence: Array.from({ length: 1 + rnd(7) }, () => str('abc', 1 + rnd(6))).join(' ') }),
  brute: ({ dictionary, sentence }) => sentence.split(' ').map((w) => dictionary.filter((r) => w.startsWith(r)).sort((a, b) => a.length - b.length)[0] ?? w).join(' '),
}
