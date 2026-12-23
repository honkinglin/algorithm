import { rnd, str } from './_gen.mjs'
export default {
  page: 'docs/zh/string/763.md', tracer: 'partitionLabels', fn: 'partitionLabels', args: ['s'],
  gen: () => ({ s: str('abcdef'.slice(0, 2 + rnd(5)), 1 + rnd(16)) }),
  // 一个切口合法：左右两边没有公共字母
  brute: ({ s }) => { const out = []; let start = 0; for (let i = 1; i <= s.length; i++) { const right = new Set(s.slice(i)); if (![...s.slice(0, i)].some((c) => right.has(c))) { out.push(i - start); start = i } } return out },
}
