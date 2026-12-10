import { rnd, str } from './_gen.mjs'
export default {
  page: 'docs/zh/sliding-window/567.md', tracer: 'checkInclusion', fn: 'checkInclusion', args: ['s1', 's2'],
  gen: () => {
    const s1 = str('abc', 1 + rnd(3))
    let s2 = str('abc', 1 + rnd(8))
    if (rnd(2) && s2.length >= s1.length) { const p = [...s1].sort(() => Math.random() - 0.5).join(''); const at = rnd(s2.length - s1.length + 1); s2 = s2.slice(0, at) + p + s2.slice(at + s1.length) }
    return { s1, s2 }
  },
  brute: ({ s1, s2 }) => { const key = (x) => [...x].sort().join(''); for (let i = 0; i + s1.length <= s2.length; i++) if (key(s2.slice(i, i + s1.length)) === key(s1)) return true; return false },
}
