import { rnd, str } from './_gen.mjs'
const real = (s) => [...s].reduce((t, c) => (c === 'i' ? [...t].reverse().join('') : t + c), '')
export default {
  page: 'docs/zh/queue/2810.md', tracer: 'faultyKeyboard', fn: 'finalString', args: ['s'],
  gen: () => ({ s: 'a' + str('abci', rnd(11)) }),
  brute: ({ s }) => real(s),
  valid: ({ s }, got) => String(got).replace(/"/g, '') === real(s),
}
