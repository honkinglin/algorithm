// Leetcode 332 · 重新安排行程
// 故事：按字母顺序坐飞机，走到没票可用的机场就写进行程单的末尾，最后倒过来读。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def findItinerary(self, tickets: List[List[str]]) -> List[str]:
        g = defaultdict(list)
        for a, b in sorted(tickets, reverse=True):
            g[a].append(b)
        route = []
        def dfs(a):
            while g[a]:
                dfs(g[a].pop())
            route.append(a)
        dfs('JFK')
        return route[::-1]
`

export function trace({ tickets = [] } = {}) {
  const E = Array.isArray(tickets) ? tickets : String(tickets).split(/[;；]/).filter((s) => s.trim()).map((s) => s.toUpperCase().match(/[A-Z]{3}/g) || [])
  const bad = () => only([], T('给 1 到 8 张机票，如 JFK,SFO;SFO,JFK，要能从 JFK 出发一次用完。', 'Give 1 to 8 tickets such as JFK,SFO;SFO,JFK that can all be used in one trip from JFK.'))
  if (!E.length || E.length > 8 || E.some((e) => e.length !== 2)) return bad()
  const g = {}
  const sorted = [...E].sort((a, b) => (a.join() < b.join() ? 1 : a.join() > b.join() ? -1 : 0))
  for (const [a, b] of sorted) { (g[a] ??= []).push(b); g[b] ??= [] }
  g.JFK ??= []
  const names = Object.keys(g).sort()
  const width = Math.max(1, ...names.map((a) => g[a].length))
  const { steps, snap } = makeRecorder([])
  const route = []
  const stack = []
  const S = (hot, o) => snap({ cells: [], table: { cols: Array.from({ length: width }, (_, i) => i + 1), rows: names.map((a) => ({ label: a, cells: Array.from({ length: width }, (_, i) => g[a][g[a].length - 1 - i] ?? '·'), marks: a === hot ? { 0: 'probe' } : {} })) }, stack: { items: [...stack], label: 'dfs' }, vars: [{ name: 'route', value: route.join(' ') || '-' }], ...o })
  S(null, { line: [3, 4, 5], speaker: 'K', say: T('每行是一个机场还没用的机票，最左边的字母序最小，先用它。', 'Each row lists an airport\'s unused tickets, smallest name first on the left.') })
  const dfs = (a) => {
    stack.push(a)
    while (g[a].length) {
      const b = g[a][g[a].length - 1]
      S(a, { line: [8, 9], speaker: 'K', say: T(`从 ${a} 飞到 ${b}，撕掉这张票。`, `Fly ${a} to ${b} and tear up that ticket.`) })
      g[a].pop()
      dfs(b)
    }
    stack.pop()
    route.push(a)
    S(a, { line: [10], speaker: 'K', say: T(`${a} 没有票可用了，写进行程单。`, `${a} has no tickets left, so write it down.`) })
  }
  dfs('JFK')
  if (route.length !== E.length + 1) return bad()
  const ans = [...route].reverse()
  if (ans.slice(1).some((b, i) => !E.some(([x, y]) => x === ans[i] && y === b))) return bad()
  S(null, { line: 12, speaker: 'K', mood: 'happy', say: T(`行程单倒过来读。答案 = ${JSON.stringify(ans)}。`, `Read the list backwards. Answer = ${JSON.stringify(ans)}.`) })
  return steps
}
