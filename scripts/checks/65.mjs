import { rnd, str } from './_gen.mjs'
export default {
  page: 'docs/zh/string/65.md', tracer: 'validNumber', fn: 'isNumber', args: ['s'],
  gen: () => ({ s: str('0123456789012345eE+-..a', 1 + rnd(7)) }),
  brute: ({ s }) => /^[+-]?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(s),
}
