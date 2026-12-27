// Leetcode 399 · 除法求值
// 故事：汇率换算：知道 a 换 b、b 换 c，就能沿着路一段段乘出 a 换 c。
import { makeRecorder, only } from './_kit.js'
import { callStack } from './_tree.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def calcEquation(self, equations, values, queries):
        g = defaultdict(dict)
        for (a, b), v in zip(equations, values):
            g[a][b] = v
            g[b][a] = 1 / v
        def dfs(x, y, seen):
            if x == y:
                return 1.0
            seen.add(x)
            for z, w in g[x].items():
                if z not in seen:
                    r = dfs(z, y, seen)
                    if r != -1.0:
                        return w * r
            return -1.0
        return [dfs(a, b, set()) if a in g and b in g else -1.0 for a, b in queries]
`

const pairs = (v) => (Array.isArray(v) ? v : String(v ?? '').split(/[;；]/).filter((s) => s.trim()).map((s) => s.split(/[,，/]/).map((x) => x.trim())))
const show = (v) => String(Number(v.toPrecision(10)))

export function trace({ equations = [], values = [], queries = [] } = {}) {
  const E = pairs(equations)
  const Q = pairs(queries)
  const bad = !E.length || E.length > 5 || E.length !== values.length || !Q.length || Q.length > 4 || values.some((v) => !(v > 0)) || [...E, ...Q].some((p) => p.length !== 2 || !p[0] || !p[1]) || E.some(([a, b]) => a === b)
  if (bad) return only([], T('等式写成 a,b（分号分开，最多 5 个），values 是同样个数的正数，查询最多 4 个。', 'Write equations as a,b (semicolon separated, at most 5), values as the same number of positive numbers, and at most 4 queries.'))
  const g = new Map()
  const edge = (a, b, v) => { if (!g.has(a)) g.set(a, new Map()); g.get(a).set(b, v) }
  E.forEach(([a, b], i) => { edge(a, b, values[i]); edge(b, a, 1 / values[i]) })
  const { steps, snap } = makeRecorder([])
  const res = []
  const path = []
  const list = [...g.keys()]
  const table = (seen, cur) => ({ cols: list.map((_, i) => i), rows: [{ label: T('变量', 'var'), cells: list, marks: Object.fromEntries(list.map((v, i) => [i, v === cur ? 'probe' : seen?.has(v) ? 'warn' : null]).filter((e) => e[1])) }, { label: T('能换到', 'edges'), cells: list.map((v) => [...g.get(v)].map(([z, w]) => `${z}×${show(w)}`).join(' ')), marks: {} }] })
  const S = (o) => { if (steps.length < 38) snap({ cells: res.map(show), stack: callStack(path), ...o }) }
  S({ table: table(), line: [3, 4, 5, 6], speaker: 'K', say: T('每个等式建两条边：a 到 b 乘 v，b 到 a 乘 1/v。', 'Each equation gives two edges: a to b times v, and b to a times 1/v.') })
  for (const [a, b] of Q) {
    if (!g.has(a) || !g.has(b)) {
      res.push(-1)
      S({ table: table(), line: [17], speaker: 'K', mood: 'surprised', say: T(`${a} / ${b}：有没出现过的变量，记 -1。`, `${a} / ${b}: an unknown variable, so -1.`) })
      continue
    }
    const seen = new Set()
    const dfs = (x, prod) => {
      path.push(x)
      if (x === b) {
        S({ table: table(seen, x), line: [8, 9], speaker: 'K', mood: 'happy', say: T(`从 ${a} 走到了 ${b}，沿路乘起来是 ${show(prod)}。`, `Reached ${b} from ${a}; the product along the path is ${show(prod)}.`) })
        path.pop()
        return prod
      }
      seen.add(x)
      S({ table: table(seen, x), line: [10, 11, 12], speaker: 'K', say: T(`找 ${a} / ${b}：现在在 ${x}，累计乘积 ${show(prod)}。`, `Finding ${a} / ${b}: at ${x} with product ${show(prod)}.`) })
      for (const [z, w] of g.get(x)) {
        if (seen.has(z)) continue
        const r = dfs(z, prod * w)
        if (r !== -1) { path.pop(); return r }
      }
      path.pop()
      return -1
    }
    const r = dfs(a, 1)
    res.push(r)
    if (r === -1) S({ table: table(), line: [16], speaker: 'K', mood: 'surprised', say: T(`${a} 和 ${b} 不连通，记 -1。`, `${a} and ${b} are not connected, so -1.`) })
  }
  snap({ cells: res.map(show), table: table(), line: 17, speaker: 'K', mood: 'happy', say: T(`查询都算完了。答案 = [${res.map(show).join(',')}]。`, `All queries are done. Answer = [${res.map(show).join(',')}].`) })
  return steps
}
