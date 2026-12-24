import { rnd } from './_gen.mjs'
import { run } from './_design.mjs'
const F = ['pushFront', 'pushMiddle', 'pushBack', 'popFront', 'popMiddle', 'popBack']
export default {
  page: 'docs/zh/queue/1670.md', tracer: 'frontMiddleBack', fn: 'FrontMiddleBackQueue', args: ['ops'], cls: { name: 'FrontMiddleBackQueue', init: 0, ops: true },
  jsFn: run('new FrontMiddleBackQueue()'),
  gen: () => ({ ops: Array.from({ length: 1 + rnd(10) }, () => { const f = F[rnd(F.length)]; return f.startsWith('push') ? [f, 1 + rnd(9)] : [f] }) }),
  brute: ({ ops }) => { const a = []; return ops.map(([f, x]) => { const n = a.length; if (f === 'pushFront') a.unshift(x); else if (f === 'pushBack') a.push(x); else if (f === 'pushMiddle') a.splice(n >> 1, 0, x); else if (!n) return -1; else return a.splice(f === 'popFront' ? 0 : f === 'popBack' ? n - 1 : (n - 1) >> 1, 1)[0]; return null }) },
}
