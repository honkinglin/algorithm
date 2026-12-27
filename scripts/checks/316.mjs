import { str, rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/stack/316.md', tracer: 'dedupLetters', fn: 'removeDuplicateLetters', args: ['s'],
  gen: () => ({ s: str('abcd', 1 + rnd(10)) }),
  brute: ({ s }) => { const k = new Set(s).size; const all = []; const go = (i, t) => { if (t.length === k) return void all.push(t); for (let j = i; j < s.length; j++) if (!t.includes(s[j])) go(j + 1, t + s[j]) }; go(0, ''); return all.sort()[0] },
}
