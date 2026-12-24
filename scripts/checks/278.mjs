import { rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/binary-search/278.md', tracer: 'firstBadVersion', fn: 'firstBadVersion', args: ['n', 'bad'],
  jsFn: '(n, bad) => { globalThis.isBadVersion = (v) => v >= bad; return firstBadVersion(n) }',
  pyFn: "lambda n, bad: (globals().__setitem__('isBadVersion', lambda v: v >= bad), Solution().firstBadVersion(n))[1]",
  gen: () => { const n = 1 + rnd(20); return { n, bad: 1 + rnd(n) } },
  brute: ({ bad }) => bad,
}
