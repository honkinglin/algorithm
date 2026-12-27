import { rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/hash-table/380.md', tracer: 'randomizedSet', fn: 'RandomizedSet', args: ['ops'],
  jsFn: "(ops) => { const s = new RandomizedSet(); return ops.map(([m, ...a]) => s[m](...a)) }",
  cls: { name: 'RandomizedSet', init: 0, ops: true },
  gen: () => { const set = new Set(); const ops = []; for (let n = 1 + rnd(10); n > 0; n--) { const r = rnd(5); const v = rnd(5); if (r === 4 && set.size) ops.push(['getRandom']); else if (r % 2) { ops.push(['remove', v]); set.delete(v) } else { ops.push(['insert', v]); set.add(v) } } return { ops } },
  brute: () => null,
  // getRandom 只要返回当前集合里的元素就算对；insert / remove 的返回值必须完全一致
  valid: ({ ops }, got) => {
    const g = typeof got === 'string' ? JSON.parse(got) : got
    const set = new Set()
    return g.length === ops.length && ops.every(([m, v], i) => {
      if (m === 'getRandom') return set.has(g[i])
      const want = m === 'insert' ? !set.has(v) : set.has(v)
      if (m === 'insert') set.add(v); else set.delete(v)
      return g[i] === want
    })
  },
}
