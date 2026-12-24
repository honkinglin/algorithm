// Leetcode 210 · 课程表 II
// 故事：排选课单：先修课都上完的课才能进队列；上完一门，就给后续课划掉一条要求。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def findOrder(self, numCourses: int, prerequisites: List[List[int]]) -> List[int]:
        graph = [[] for _ in range(numCourses)]
        need = [0] * numCourses
        for a, b in prerequisites:
            graph[b].append(a)
            need[a] += 1
        order = [i for i in range(numCourses) if need[i] == 0]
        for c in order:
            for nxt in graph[c]:
                need[nxt] -= 1
                if need[nxt] == 0:
                    order.append(nxt)
        return order if len(order) == numCourses else []
`

const parse = (v) => (Array.isArray(v) ? v : String(v ?? '').split(/[;；|]/).map((r) => (r.match(/\d+/g) || []).map(Number)).filter((r) => r.length))

export function trace({ numCourses = 0, prerequisites = [] } = {}) {
  const pre = parse(prerequisites)
  const N = numCourses
  if (!Number.isInteger(N) || N < 1 || N > 6) return only([], T('课程数要在 1 到 6 之间。', 'numCourses must be between 1 and 6.'))
  if (pre.length > 8 || pre.some((p) => p.length !== 2 || p.some((x) => x < 0 || x >= N))) return only([], T('先修关系写成 a,b 并用分号隔开，最多 8 条，编号要在范围内。', 'Write each prerequisite as a,b separated by semicolons, at most 8, with valid course numbers.'))
  const graph = Array.from({ length: N }, () => [])
  const need = Array(N).fill(0)
  for (const [a, b] of pre) {
    graph[b].push(a)
    need[a]++
  }
  const order = need.map((v, i) => (v === 0 ? i : -1)).filter((i) => i >= 0)
  const { steps, snap } = makeRecorder([])
  const S = (head, hot, o) => snap({
    cells: [],
    vars: [{ name: 'order', value: JSON.stringify(order) }],
    stack: { type: 'queue', items: order.slice(head), label: T('队列', 'queue') },
    table: {
      cols: need.map((_, i) => i),
      rows: [
        { label: 'need', cells: [...need], marks: Object.fromEntries(need.map((v, i) => [i, i === hot ? 'probe' : v === 0 ? 'add' : null]).filter((e) => e[1])) },
        { label: T('后续课', 'unlocks'), cells: graph.map((l) => (l.length ? l.join(',') : '-')) },
      ],
    },
    ...o,
  })
  S(0, null, { line: [3, 4, 5, 6, 7], speaker: 'K', say: T('need[i] 是第 i 门课还差几门先修课。[a, b] 表示学 a 之前要先学 b。', 'need[i] counts the unmet prerequisites of course i. [a, b] means b comes before a.') })
  S(0, null, { line: 8, speaker: 'K', say: order.length ? T(`need 为 0 的课 ${order.join('、')} 可以直接上，先进队。`, `Courses ${order.join(', ')} need nothing, so they enter the queue.`) : T('没有任何一门课可以直接上。', 'No course can be taken right away.') })
  for (let h = 0; h < order.length; h++) {
    const c = order[h]
    S(h + 1, c, { line: 9, speaker: 'K', say: T(`上课程 ${c}。`, `Take course ${c}.`) })
    for (const nx of graph[c]) {
      need[nx]--
      const ready = need[nx] === 0
      if (ready) order.push(nx)
      S(h + 1, nx, { line: ready ? [10, 11, 12, 13] : [10, 11], speaker: 'K', mood: ready ? 'happy' : 'calm', say: ready ? T(`课程 ${nx} 的要求全满足了，进队。`, `Course ${nx} now has everything it needs: enqueue it.`) : T(`课程 ${nx} 少了一条要求，还差 ${need[nx]} 条。`, `Course ${nx} has one requirement less, ${need[nx]} to go.`) })
    }
  }
  const ok = order.length === N
  S(order.length, null, { line: 14, speaker: 'K', mood: ok ? 'happy' : 'surprised', say: ok ? T(`${N} 门课都排上了。答案 = ${JSON.stringify(order)}。`, `All ${N} courses are scheduled. Answer = ${JSON.stringify(order)}.`) : T(`只排上 ${order.length} 门，剩下的互相等待，形成了环。答案 = []。`, `Only ${order.length} could be scheduled; the rest wait on each other in a cycle. Answer = [].`) })
  return steps
}
