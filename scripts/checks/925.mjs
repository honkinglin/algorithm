import { rnd, str } from './_gen.mjs'
export default {
  page: 'docs/zh/two-pointer/925.md', tracer: 'longPressedName', fn: 'isLongPressedName', args: ['name', 'typed'],
  gen: () => { const name = str('ab', 1 + rnd(5)); const typed = rnd(2) ? [...name].map((c) => c.repeat(1 + rnd(2))).join('') : str('ab', 1 + rnd(9)); return { name, typed } },
  brute: ({ name, typed }) => {
    const groups = (s) => s.match(/(.)\1*/g)
    const a = groups(name)
    const b = groups(typed)
    return a.length === b.length && a.every((g, i) => g[0] === b[i][0] && g.length <= b[i].length)
  },
}
