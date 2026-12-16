// Leetcode 437 · 路径总和 III
// 故事：一路走一路记「到这里一共走了多少」（前缀和）。想知道有没有一段路刚好是 target，只要看之前有没有人记过「前缀和 - target」。
import { makeRecorder, only } from './_kit.js'
import { parse, view } from './_tree.js'

export const code = `class Solution:
    def pathSum(self, root: Optional[TreeNode], targetSum: int) -> int:
        cnt = defaultdict(int)
        cnt[0] = 1
        def dfs(node, curr):
            if not node:
                return 0
            curr += node.val
            res = cnt[curr - targetSum]
            cnt[curr] += 1
            res += dfs(node.left, curr)
            res += dfs(node.right, curr)
            cnt[curr] -= 1
            return res
        return dfs(root, 0)
`

export function trace({ root = '', targetSum = 0 } = {}) {
  const tr = parse(root)
  if (tr.error) return only([], tr.error)
  const { steps, snap } = makeRecorder([])
  const cnt = new Map([[0, 1]])
  const path = []
  const pre = []
  let total = 0
  const S = (cur, extra, o) => {
    const marks = {}
    const notes = {}
    path.forEach((id, i) => { marks[id] = 'warn'; notes[id] = String(pre[i + 1]) })
    Object.assign(marks, extra || {})
    if (cur !== null && !marks[cur]) marks[cur] = 'probe'
    const keys = [...cnt.keys()].filter((k) => cnt.get(k) > 0)
    const sm = {}
    if (o.need !== undefined) keys.forEach((k, i) => { if (k === o.need) sm[i] = 'add' })
    const { need, ...rest } = o
    return snap({ cells: [], ...view(tr, { marks, notes }), stack: { items: keys.map((k) => `${k}×${cnt.get(k)}`), label: '前缀和 cnt', marks: sm }, vars: [{ name: 'targetSum', value: targetSum }, { name: 'ans', value: total }], ...rest })
  }
  if (tr.root === null) {
    S(null, {}, { line: [6, 7], speaker: 'K', say: '空树，没有任何路径。答案 = 0。' })
    return steps
  }
  pre.push(0)
  S(null, {}, { line: [3, 4], speaker: 'K', say: `先放一条「空路径」：前缀和 0 出现过 1 次（cnt[0] = 1）。这样从根出发的路径也能被数到。目标 targetSum = ${targetSum}。` })
  const dfs = (id) => {
    const n = tr.nodes[id]
    const curr = pre[pre.length - 1] + n.v
    path.push(id)
    pre.push(curr)
    const need = curr - targetSum
    const hit = cnt.get(need) || 0
    const ex = {}
    if (hit) {
      pre.slice(0, -1).forEach((p, k) => {
        if (p === need) for (let j = k; j < path.length; j++) ex[path[j]] = 'add'
      })
    }
    total += hit
    S(id, ex, { need, line: [8, 9], speaker: 'K', mood: hit ? 'happy' : 'calm', say: `走到 ${n.v}：前缀和 curr = ${curr}。要找一段和为 ${targetSum} 的路，就看之前有没有前缀和 ${curr} - ${targetSum} = ${need}，有 ${hit} 个${hit ? `，所以有 ${hit} 条以 ${n.v} 结尾的合法路径（绿色）。` : '，没有，这里没有合法路径。'}` })
    cnt.set(curr, (cnt.get(curr) || 0) + 1)
    if (n.l !== null) dfs(n.l)
    if (n.r !== null) dfs(n.r)
    cnt.set(curr, cnt.get(curr) - 1)
    path.pop()
    pre.pop()
    S(null, {}, { line: [13], speaker: 'K', say: `${n.v} 的左右两边都走完了，把前缀和 ${curr} 的记录擦掉一次（回溯），回到上一个节点。` })
  }
  dfs(tr.root)
  S(null, {}, { line: [15], speaker: 'K', mood: 'happy', say: `整棵树走完。答案 = ${total}。` })
  return steps
}
