import { rnd } from './_gen.mjs'
// 小数据用搜索求最短时间
const best = (tasks, n) => { const kinds = [...new Set(tasks)]; const memo = new Map(); const go = (left, cool) => { if (left.every((x) => !x)) return 0; const key = left.join() + '|' + cool.join(); if (memo.has(key)) return memo.get(key); const next = cool.map((c) => Math.max(0, c - 1)); let out = Infinity, any = false; left.forEach((c, i) => { if (c && !cool[i]) { any = true; const l = [...left]; l[i]--; const cl = [...next]; cl[i] = n; out = Math.min(out, 1 + go(l, cl)) } }); if (!any) out = 1 + go(left, next); memo.set(key, out); return out }; return go(kinds.map((k) => tasks.filter((t) => t === k).length), kinds.map(() => 0)) }
export default {
  page: 'docs/zh/heap/621.md', tracer: 'taskScheduler', fn: 'leastInterval', args: ['tasks', 'n'],
  gen: () => ({ tasks: Array.from({ length: 1 + rnd(9) }, () => 'ABCD'[rnd(4)]), n: rnd(4) }),
  brute: ({ tasks, n }) => best(tasks, n),
}
