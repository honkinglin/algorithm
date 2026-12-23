// (English narration)
import { makeRecorder, only } from './_kit.js'
import { withLang } from './_lang.js'
import { parse, view, callStack, subtreeOf, fmtLevel } from './_tree.js'

export const code = `class Solution:
    def subtreeWithAllDeepest(self, root: Optional[TreeNode]) -> Optional[TreeNode]:
        def dfs(node):
            if not node:
                return 0, None
            left_depth, left_lca = dfs(node.left)
            right_depth, right_lca = dfs(node.right)
            if left_depth > right_depth:
                return left_depth + 1, left_lca
            elif right_depth > left_depth:
                return right_depth + 1, right_lca
            else:
                return left_depth + 1, node
        return dfs(root)[1]
`

function run({ root = '' } = {}) {
  const tr = parse(root)
  if (tr.error) return only([], tr.error)
  const { steps, snap } = makeRecorder([])
  if (tr.root === null) {
    snap({ cells: [], ...view(tr), vars: [], line: [4, 5], speaker: 'K', say: 'Empty tree. Answer = [].' })
    return steps
  }
  const stack = []
  const ret = {}
  const S = (cur, extra, o) => {
    const marks = {}
    const notes = {}
    Object.keys(ret).forEach((id) => { notes[id] = `↑${ret[id]}` })
    stack.forEach((id) => { marks[id] = 'warn' })
    Object.assign(marks, extra || {})
    if (cur !== null && !marks[cur]) marks[cur] = 'probe'
    return snap({ cells: [], ...view(tr, { marks, notes }), stack: callStack(stack.map((id) => `dfs(${tr.nodes[id].v})`)), vars: [], ...o })
  }
  S(null, {}, { line: [3], speaker: 'K', say: 'There may be several deepest nodes; find the smallest subtree containing them all. Bottom up, each subtree reports its depth (height) and the lowest common ancestor lca of its deepest nodes.' })
  const dfs = (id) => {
    if (id === null) return [0, null]
    const n = tr.nodes[id]
    stack.push(id)
    if (n.l !== null || n.r !== null) S(id, {}, { line: [6, 7], speaker: 'K', say: `Arrive at ${n.v}: ask the left, then the right.` })
    const [ld, ll] = dfs(n.l)
    const [rd, rl] = dfs(n.r)
    let res
    let line
    let say
    if (ld > rd) {
      res = [ld + 1, ll]
      line = [8, 9]
      say = `Back at ${n.v}: the left is ${ld} deep, the right only ${rd}. All the deepest are on the left, so keep the left lca ${tr.nodes[ll].v}, height ${ld + 1}.`
    } else if (rd > ld) {
      res = [rd + 1, rl]
      line = [10, 11]
      say = `Back at ${n.v}: the right is ${rd} deep, the left only ${ld}. All the deepest are on the right, so keep the right lca ${tr.nodes[rl].v}, height ${rd + 1}.`
    } else {
      res = [ld + 1, id]
      line = [12, 13]
      say = ld === 0 ? `Arrive at ${n.v}: a leaf, both sides empty. For now it is the deepest itself, lca is itself, height 1.` : `Back at ${n.v}: both sides equally deep (${ld}), the deepest are spread on both, so only ${n.v} is an ancestor of all. lca = ${n.v}, height ${ld + 1}.`
    }
    ret[id] = res[0]
    S(id, { [res[1]]: 'add' }, { line, speaker: 'K', mood: ld === rd ? 'happy' : 'calm', say })
    stack.pop()
    return res
  }
  const [, lca] = dfs(tr.root)
  const sub = subtreeOf(tr, lca)
  stack.length = 0
  const marks = {}
  const mark = (i) => { if (i === null) return; marks[i] = 'add'; mark(tr.nodes[i].l); mark(tr.nodes[i].r) }
  mark(lca)
  S(null, marks, { line: [14], speaker: 'K', mood: 'happy', say: `The lca the root returns is ${tr.nodes[lca].v}; its whole subtree is the answer. Answer = ${fmtLevel(sub)}.` })
  return steps
}

export const trace = withLang('en', run)
