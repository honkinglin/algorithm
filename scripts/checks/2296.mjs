import { rnd, str } from './_gen.mjs'
import { run } from './_design.mjs'
export default {
  page: 'docs/zh/stack/2296.md', tracer: 'textEditor', fn: 'TextEditor', args: ['ops'], cls: { name: 'TextEditor', init: 0, ops: true },
  jsFn: run('new TextEditor()'),
  gen: () => ({ ops: Array.from({ length: 1 + rnd(10) }, () => { const r = rnd(5); return r < 2 ? ['addText', str('abc', 1 + rnd(8))] : [['deleteText', 'cursorLeft', 'cursorRight'][r - 2], 1 + rnd(8)] }) }),
  brute: ({ ops }) => {
    let s = '', c = 0
    return ops.map(([f, a]) => {
      if (f === 'addText') { s = s.slice(0, c) + a + s.slice(c); c += a.length; return null }
      if (f === 'deleteText') { const k = Math.min(a, c); s = s.slice(0, c - k) + s.slice(c); c -= k; return k }
      c = f === 'cursorLeft' ? Math.max(0, c - a) : Math.min(s.length, c + a)
      return s.slice(Math.max(0, c - 10), c)
    })
  },
}
