import { rnd, str, ranges } from './_gen.mjs'
export default {
  page: 'docs/zh/sliding-window/1208.md', tracer: 'equalSubstring', fn: 'equalSubstring', args: ['s', 't', 'maxCost'],
  gen: () => { const n = 1 + rnd(10); return { s: str('abcdef', n), t: str('abcdef', n), maxCost: rnd(8) } },
  brute: ({ s, t, maxCost }) => Math.max(0, ...ranges(s.length).filter(([i, j]) => {
    let c = 0
    for (let x = i; x <= j; x++) c += Math.abs(s.charCodeAt(x) - t.charCodeAt(x))
    return c <= maxCost
  }).map(([i, j]) => j - i + 1)),
}
