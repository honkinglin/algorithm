import { rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/string/443.md', tracer: 'compress', fn: 'compress', args: ['chars'],
  gen: () => { const out = []; const g = 1 + rnd(4); for (let i = 0; i < g; i++) { const c = 'abc'[rnd(3)]; const k = rnd(4) === 0 ? 10 + rnd(3) : 1 + rnd(4); for (let j = 0; j < k; j++) out.push(c) } return { chars: out } },
  brute: ({ chars }) => { let len = 0; let i = 0; while (i < chars.length) { let j = i; while (j < chars.length && chars[j] === chars[i]) j++; len += 1 + (j - i > 1 ? String(j - i).length : 0); i = j } return len },
}
