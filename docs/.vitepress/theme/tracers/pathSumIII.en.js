// (English narration)
import { makeRecorder, only } from './_kit.js'
import { withLang } from './_lang.js'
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

function run({ root = '', targetSum = 0 } = {}) {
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
    return snap({ cells: [], ...view(tr, { marks, notes }), stack: { items: keys.map((k) => `${k}×${cnt.get(k)}`), label: 'prefix sum cnt', marks: sm }, vars: [{ name: 'targetSum', value: targetSum }, { name: 'ans', value: total }], ...rest })
  }
  if (tr.root === null) {
    S(null, {}, { line: [6, 7], speaker: 'K', say: 'Empty tree, no paths. Answer = 0.' })
    return steps
  }
  pre.push(0)
  S(null, {}, { line: [3, 4], speaker: 'K', say: `First place an empty path: prefix sum 0 has occurred once (cnt[0] = 1), so paths starting at the root are counted too. Target targetSum = ${targetSum}.` })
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
    S(id, ex, { need, line: [8, 9], speaker: 'K', mood: hit ? 'happy' : 'calm', say: `At ${n.v}: prefix sum curr = ${curr}. To find a stretch summing to ${targetSum}, look for an earlier prefix sum ${curr} - ${targetSum} = ${need}: ${hit} found${hit ? `, so ${hit} valid path(s) end at ${n.v} (green).` : ', none, no valid path here.'}` })
    cnt.set(curr, (cnt.get(curr) || 0) + 1)
    if (n.l !== null) dfs(n.l)
    if (n.r !== null) dfs(n.r)
    cnt.set(curr, cnt.get(curr) - 1)
    path.pop()
    pre.pop()
    S(null, {}, { line: [13], speaker: 'K', say: `Both sides of ${n.v} are done, erase one record of prefix sum ${curr} (backtrack) and return to the node above.` })
  }
  dfs(tr.root)
  S(null, {}, { line: [15], speaker: 'K', mood: 'happy', say: `The whole tree is walked. Answer = ${total}.` })
  return steps
}

export const trace = withLang('en', run)
