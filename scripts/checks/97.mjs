import { str, rnd } from './_gen.mjs'
const ok = (a, b, c) => (!c ? !a && !b : (a[0] === c[0] && ok(a.slice(1), b, c.slice(1))) || (b[0] === c[0] && ok(a, b.slice(1), c.slice(1))))
export default {
  page: 'docs/zh/dynamic-programming/97.md', tracer: 'interleave', fn: 'isInterleave', args: ['s1', 's2', 's3'],
  gen: () => { const s1 = str('ab', rnd(5)), s2 = str('ab', rnd(5)); let i = 0, j = 0, s3 = ''; while (i < s1.length || j < s2.length) s3 += j >= s2.length || (i < s1.length && rnd(2)) ? s1[i++] : s2[j++]; const r = rnd(4); if (r === 0) s3 = str('ab', s3.length); if (r === 1 && rnd(3) === 0) s3 += 'a'; return { s1, s2, s3 } },
  brute: ({ s1, s2, s3 }) => s1.length + s2.length === s3.length && ok(s1, s2, s3),
}
