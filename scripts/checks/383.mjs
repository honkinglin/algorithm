import { rnd, str } from './_gen.mjs'
export default {
  page: 'docs/zh/hash-table/383.md', tracer: 'canConstruct', fn: 'canConstruct', args: ['ransomNote', 'magazine'],
  gen: () => {
    const magazine = str('abc', 1 + rnd(8))
    const ransomNote = rnd(2) ? [...magazine].filter(() => rnd(2)).join('') || 'a' : str('abc', 1 + rnd(5))
    return { ransomNote, magazine }
  },
  brute: ({ ransomNote, magazine }) => {
    const m = [...magazine]
    for (const c of ransomNote) { const i = m.indexOf(c); if (i < 0) return false; m.splice(i, 1) }
    return true
  },
}
