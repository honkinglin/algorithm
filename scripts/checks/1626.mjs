import { ints, rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/binary-search/1626.md', tracer: 'bestTeam', fn: 'bestTeamScore', args: ['scores', 'ages'],
  gen: () => { const n = 1 + rnd(8); return { scores: ints(n, 1, 9), ages: ints(n, 1, 5) } },
  brute: ({ scores, ages }) => { let best = 0; for (let m = 1; m < 1 << scores.length; m++) { const ids = scores.map((_, i) => i).filter((i) => (m >> i) & 1); if (ids.every((i) => ids.every((j) => !(ages[i] < ages[j] && scores[i] > scores[j])))) best = Math.max(best, ids.reduce((a, i) => a + scores[i], 0)) } return best },
}
