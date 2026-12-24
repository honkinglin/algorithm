import { rnd, str } from './_gen.mjs'
export default {
  page: 'docs/zh/string/28.md', tracer: 'strStrKmp', fn: 'strStr', args: ['haystack', 'needle'],
  gen: () => ({ haystack: str('ab', 1 + rnd(12)), needle: str('ab', 1 + rnd(5)) }),
  brute: ({ haystack, needle }) => haystack.indexOf(needle),
}
