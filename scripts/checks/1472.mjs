import { rnd, str } from './_gen.mjs'
import { run } from './_design.mjs'
export default {
  page: 'docs/zh/stack/1472.md', tracer: 'browserHistory', fn: 'BrowserHistory', args: ['homepage', 'ops'], cls: { name: 'BrowserHistory', init: 1, ops: true },
  jsFn: run('new BrowserHistory(...init)'),
  gen: () => ({ homepage: 'home', ops: Array.from({ length: 1 + rnd(10) }, () => { const r = rnd(4); return r < 2 ? ['visit', str('abc', 2)] : [r === 2 ? 'back' : 'forward', 1 + rnd(3)] }) }),
  brute: ({ homepage, ops }) => {
    let past = [], now = homepage, future = []
    return ops.map(([f, a]) => {
      if (f === 'visit') { past.push(now); now = a; future = []; return null }
      const [from, to] = f === 'back' ? [past, future] : [future, past]
      for (let i = 0; i < a && from.length; i++) { to.push(now); now = from.pop() }
      return now
    })
  },
}
