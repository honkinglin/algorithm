import { rnd, str } from './_gen.mjs'
export default {
  page: 'docs/zh/queue/649.md', tracer: 'dota2Senate', fn: 'predictPartyVictory', args: ['senate'],
  gen: () => ({ senate: str('RD', 1 + rnd(10)) }),
  brute: ({ senate }) => {
    const q = [...senate]
    const ban = { R: 0, D: 0 }
    for (;;) {
      if (!q.includes('R')) return 'Dire'
      if (!q.includes('D')) return 'Radiant'
      const x = q.shift()
      if (ban[x]) { ban[x]--; continue }
      ban[x === 'R' ? 'D' : 'R']++
      q.push(x)
    }
  },
}
