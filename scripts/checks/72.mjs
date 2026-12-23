import { rnd, str } from './_gen.mjs'
export default {
  page: 'docs/zh/dynamic-programming/72.md', tracer: 'minDistance', fn: 'minDistance', args: ['word1', 'word2'],
  gen: () => ({ word1: str('abc', rnd(7)), word2: str('abc', rnd(7)) }),
  brute: ({ word1, word2 }) => { const memo = new Map(); const f = (i, j) => { if (i === word1.length) return word2.length - j; if (j === word2.length) return word1.length - i; const key = i * 100 + j; if (!memo.has(key)) memo.set(key, word1[i] === word2[j] ? f(i + 1, j + 1) : 1 + Math.min(f(i + 1, j), f(i, j + 1), f(i + 1, j + 1))); return memo.get(key) }; return f(0, 0) },
}
