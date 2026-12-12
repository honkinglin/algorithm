import { rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/queue/933.md', tracer: 'RecentCounter', fn: 'ping', args: ['queries'],
  jsFn: '(queries) => { const o = new RecentCounter(); return queries.map(([t]) => o.ping(t)); }',
  cls: { name: 'RecentCounter', init: 0, method: 'ping' },
  gen: () => { const pings = []; let t = 0; const len = 1 + rnd(8); for (let i = 0; i < len; i++) { t += 1 + rnd(rnd(2) ? 1500 : 4000); pings.push(t) } return { pings, queries: pings.map((x) => [x]) } },
  brute: ({ pings }) => pings.map((t, i) => pings.slice(0, i + 1).filter((v) => v >= t - 3000).length),
}
