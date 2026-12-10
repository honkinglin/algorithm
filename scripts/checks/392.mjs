import { rnd, str } from './_gen.mjs'
export default {
  page: 'docs/zh/two-pointer/392.md', tracer: 'isSubsequence', fn: 'isSubsequence', args: ['s', 't'],
  gen: () => {
    const t = str('abc', 1 + rnd(8))
    // 一半概率从 t 里抽字符造出必然成立的 s
    const s = rnd(2) ? [...t].filter(() => rnd(2)).join('') : str('abc', rnd(4))
    return { s, t }
  },
  brute: ({ s, t }) => {
    const re = new RegExp('^.*' + [...s].join('.*') + '.*$')
    return s === '' ? true : re.test(t)
  },
}
