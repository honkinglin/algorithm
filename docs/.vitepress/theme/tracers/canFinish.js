// Leetcode 207 · 课程表
// 故事：先修关系是一张有向图。顺着「学完它才能学谁」一路走，如果走回了「正在走的路」上，就是绕了一圈，永远学不完。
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
  if (!Number.isInteger(N) || N < 1) return only([], '课程数 numCourses 要大于等于 1。')
  if (N > 6) return only([], '课程数最多 6。')
  if (pre.some((p) => p.length !== 2 || p.some((x) => x < 0 || x >= N))) return only([], `先修关系写成 a,b 的形式，用分号隔开（如 1,0;0,1），课程编号在 0 到 ${N - 1} 之间。`)
  if (pre.length > 8) return only([], '先修关系最多 8 条。')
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
    return { cols: Array.from({ length: N }, (_, i) => `课${i}`), rows: [{ label: '状态', cells: vis.map((v) => sym[v]), marks }, { label: '学完后能学', cells: graph.map((l) => (l.length ? l.join(',') : '—')) }] }
  }
  const stk = () => callStack(path.map((c) => `dfs(${c})`), '递归栈')
  const edges = pre.length ? pre.map(([a, b]) => `${b}→${a}`).join('、') : '没有先修关系'
  snap({ cells: [], table: table(null), vars: [], line: [3, 4, 5, 6, 7, 8, 9], speaker: 'K', say: `先修关系 [a, b] 表示「学 a 之前要先学 b」，画成箭头 b → a：${edges}。下面一行写着每门课「学完以后能学哪些课」。状态：○ 没走过，● 正在走（在当前这条路上），✓ 走完了。如果沿着箭头走，走到了一个 ●，说明绕了一圈（有环），永远学不完。` })
  let cycle = false
  function dfs(c) {
    if (vis[c] === 1) {
      snap({ cells: [], table: table(c, true), stack: stk(), vars: [{ name: 'course', value: c }], line: [11, 12], speaker: 'K', mood: 'surprised', say: `走到课 ${c}，它的状态是 ●：就在当前这条路上。绕了一圈，有环！永远学不完，返回 false。` })
      return false
    }
    if (vis[c] === 2) {
      snap({ cells: [], table: table(c), stack: stk(), vars: [{ name: 'course', value: c }], line: [13, 14], speaker: 'K', mood: 'calm', say: `走到课 ${c}，它的状态是 ✓：已经完整检查过，没有问题，直接返回 true，不用重走。` })
      return true
    }
    vis[c] = 1
    path.push(c)
    snap({ cells: [], table: table(c), stack: stk(), vars: [{ name: 'course', value: c }], line: [15], speaker: 'K', mood: 'happy', say: `走到课 ${c}，标成 ●（正在走）。${graph[c].length ? `学完它后能学：${graph[c].join('、')}，一个一个往下走。` : '它后面没有别的课了。'}` })
    for (const nx of graph[c]) if (!dfs(nx)) return false
    path.pop()
    vis[c] = 2
    snap({ cells: [], table: table(c), stack: stk(), vars: [{ name: 'course', value: c }], line: [20, 21], speaker: 'K', mood: 'happy', say: `课 ${c} 后面所有的课都检查完了，没有环，标成 ✓（走完了），退回上一层。` })
    return true
  }
  for (let i = 0; i < N; i++) {
    if (vis[i] === 0) snap({ cells: [], table: table(i), stack: stk(), vars: [{ name: 'i', value: i }], line: [22, 23], speaker: 'K', say: `外层循环：看课 ${i}，还没走过，从它出发 DFS。` })
    if (!dfs(i)) { cycle = true; break }
  }
  snap({ cells: [], table: table(null), vars: [], line: cycle ? [24] : [25], speaker: 'K', mood: cycle ? 'surprised' : 'happy', say: cycle ? `发现了环，不可能学完所有课。答案 = false。` : `每门课都走过了，一个环也没有，可以学完。答案 = true。` })
  return steps
}
