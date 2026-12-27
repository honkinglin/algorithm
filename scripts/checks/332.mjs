import { rnd } from './_gen.mjs'
const ports = ['JFK', 'ATL', 'SFO', 'LAX']
export default {
  page: 'docs/zh/grid-graph/332.md', tracer: 'itinerary', fn: 'findItinerary', args: ['tickets'],
  // 从 JFK 随机走一条路当机票，保证至少有一个解
  gen: () => { let at = 'JFK'; const t = []; for (let n = 1 + rnd(8); n > 0; n--) { const to = ports.filter((p) => p !== at)[rnd(3)]; t.push([at, to]); at = to } return { tickets: t.sort(() => Math.random() - 0.5) } },
  // 按字典序回溯，第一个用完所有机票的就是答案
  brute: ({ tickets }) => { const t = [...tickets].sort((a, b) => (a.join() < b.join() ? -1 : 1)); const used = []; const path = ['JFK']; const go = () => { if (path.length === t.length + 1) return true; for (let i = 0; i < t.length; i++) if (!used[i] && t[i][0] === path.at(-1)) { used[i] = true; path.push(t[i][1]); if (go()) return true; path.pop(); used[i] = false } return false }; go(); return path },
}
