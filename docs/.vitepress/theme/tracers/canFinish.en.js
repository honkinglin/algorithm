// Leetcode 207 · Course Schedule (English narration)
// Story: prerequisites are arrows. Follow the arrows; if we get back to a course on the current path, there is a cycle and we can never finish.
import { makeRecorder, only } from './_kit.js'
import { callStack } from './_tree.js'

export const code = `class Solution:
    def canFinish(self, numCourses: int, prerequisites: List[List[int]]) -> bool:
        graph = {}
        for a, b in prerequisites:
            if b in graph:
                graph[b].append(a)
            else:
                graph[b] = [a]
        visited = [0] * numCourses
        def dfs(course):
            if visited[course] == 1:
                return False
            if visited[course] == 2:
                return True
            visited[course] = 1
            if course in graph:
                for next in graph[course]:
                    if not dfs(next):
                        return False
            visited[course] = 2
            return True
        for i in range(numCourses):
            if not dfs(i):
                return False
        return True
`

function parsePre(input) {
  if (Array.isArray(input)) return input.map((p) => [...p])
  return String(input ?? '').split(/[;；|/]/).map((r) => (r.match(/\d+/g) || []).map(Number)).filter((r) => r.length)
}

export function trace({ numCourses = 0, prerequisites = [] } = {}) {
  const pre = parsePre(prerequisites)
  const N = numCourses
  if (!Number.isInteger(N) || N < 1) return only([], 'numCourses must be at least 1.')
  if (N > 6) return only([], 'At most 6 courses.')
  if (pre.some((p) => p.length !== 2 || p.some((x) => x < 0 || x >= N))) return only([], `Write prerequisites as a,b separated by semicolons (e.g. 1,0;0,1), with course numbers between 0 and ${N - 1}.`)
  if (pre.length > 8) return only([], 'At most 8 prerequisites.')
  const graph = Array.from({ length: N }, () => [])
  for (const [a, b] of pre) graph[b].push(a)
  const vis = Array(N).fill(0)
  const path = []
  const { steps, snap } = makeRecorder([])
  const sym = ['○', '●', '✓']
  const table = (cur, bad) => {
    const marks = {}
    vis.forEach((v, i) => { if (v === 1) marks[i] = 'warn'; if (v === 2) marks[i] = 'add' })
    if (cur !== null) marks[cur] = bad ? 'conflict' : 'probe'
    return { cols: Array.from({ length: N }, (_, i) => `C${i}`), rows: [{ label: 'state', cells: vis.map((v) => sym[v]), marks }, { label: 'unlocks', cells: graph.map((l) => (l.length ? l.join(',') : '—')) }] }
  }
  const stk = () => callStack(path.map((c) => `dfs(${c})`), 'call stack')
  const edges = pre.length ? pre.map(([a, b]) => `${b}→${a}`).join(', ') : 'no prerequisites'
  snap({ cells: [], table: table(null), vars: [], line: [3, 4, 5, 6, 7, 8, 9], speaker: 'K', say: `A prerequisite [a, b] means "take b before a", drawn as an arrow b → a: ${edges}. The second row lists which courses each course unlocks. States: ○ not visited, ● being visited (on the current path), ✓ done. If following the arrows reaches a ●, we went around in a circle (a cycle) and can never finish.` })
  let cycle = false
  function dfs(c) {
    if (vis[c] === 1) {
      snap({ cells: [], table: table(c, true), stack: stk(), vars: [{ name: 'course', value: c }], line: [11, 12], speaker: 'K', mood: 'surprised', say: `Reached course ${c}, whose state is ●: it is on the current path. We went around in a circle, a cycle! We can never finish, so return false.` })
      return false
    }
    if (vis[c] === 2) {
      snap({ cells: [], table: table(c), stack: stk(), vars: [{ name: 'course', value: c }], line: [13, 14], speaker: 'K', mood: 'calm', say: `Reached course ${c}, whose state is ✓: it was fully checked and is fine, so return true without walking it again.` })
      return true
    }
    vis[c] = 1
    path.push(c)
    snap({ cells: [], table: table(c), stack: stk(), vars: [{ name: 'course', value: c }], line: [15], speaker: 'K', mood: 'happy', say: `Reached course ${c} and marked it ● (being visited). ${graph[c].length ? `Finishing it unlocks: ${graph[c].join(', ')}, so go down one by one.` : 'No other course comes after it.'}` })
    for (const nx of graph[c]) if (!dfs(nx)) return false
    path.pop()
    vis[c] = 2
    snap({ cells: [], table: table(c), stack: stk(), vars: [{ name: 'course', value: c }], line: [20, 21], speaker: 'K', mood: 'happy', say: `Everything after course ${c} has been checked and there is no cycle, so mark it ✓ (done) and go back up one level.` })
    return true
  }
  for (let i = 0; i < N; i++) {
    if (vis[i] === 0) snap({ cells: [], table: table(i), stack: stk(), vars: [{ name: 'i', value: i }], line: [22, 23], speaker: 'K', say: `Outer loop: look at course ${i}, not visited yet, so start DFS from it.` })
    if (!dfs(i)) { cycle = true; break }
  }
  snap({ cells: [], table: table(null), vars: [], line: cycle ? [24] : [25], speaker: 'K', mood: cycle ? 'surprised' : 'happy', say: cycle ? `Found a cycle, so it is impossible to finish all courses. Answer = false.` : `Every course has been visited and there is no cycle, so we can finish. Answer = true.` })
  return steps
}
