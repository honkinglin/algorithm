// Leetcode 865 · 具有所有最深节点的最小子树
// 故事：每棵子树向上报两件事：「我这里最深有几层」「最深的那些人的最近公共祖先是谁」。左右一样深，我就是祖先。
import { makeRecorder, only } from './_kit.js'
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

export function trace({ root = '' } = {}) {
  const tr = parse(root)
  if (tr.error) return only([], tr.error)
  const { steps, snap } = makeRecorder([])
  if (tr.root === null) {
    snap({ cells: [], ...view(tr), vars: [], line: [4, 5], speaker: 'K', say: '空树。答案 = []。' })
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
  S(null, {}, { line: [3], speaker: 'K', say: '最深的节点可能不止一个。要找包含它们所有的最小子树。从下往上，每棵子树都报告：最深有几层（高度），以及最深那些节点的最近公共祖先 lca。' })
  const dfs = (id) => {
    if (id === null) return [0, null]
    const n = tr.nodes[id]
    stack.push(id)
    if (n.l !== null || n.r !== null) S(id, {}, { line: [6, 7], speaker: 'K', say: `来到 ${n.v}：先问左边、再问右边。` })
    const [ld, ll] = dfs(n.l)
    const [rd, rl] = dfs(n.r)
    let res
    let line
    let say
    if (ld > rd) {
      res = [ld + 1, ll]
      line = [8, 9]
      say = `回到 ${n.v}：左边深 ${ld} 层，右边只有 ${rd} 层。最深的节点都在左边，lca 沿用左边的 ${tr.nodes[ll].v}，高度 ${ld + 1}。`
    } else if (rd > ld) {
      res = [rd + 1, rl]
      line = [10, 11]
      say = `回到 ${n.v}：右边深 ${rd} 层，左边只有 ${ld} 层。最深的节点都在右边，lca 沿用右边的 ${tr.nodes[rl].v}，高度 ${rd + 1}。`
    } else {
      res = [ld + 1, id]
      line = [12, 13]
      say = ld === 0 ? `来到 ${n.v}：它是叶子，左右都是空。目前它自己就是最深的，lca 是它自己，高度 1。` : `回到 ${n.v}：左右两边一样深（都是 ${ld} 层），最深的节点分布在两边，只有 ${n.v} 能同时是它们的祖先。lca = ${n.v}，高度 ${ld + 1}。`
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
  S(null, marks, { line: [14], speaker: 'K', mood: 'happy', say: `根节点最终返回的 lca 是 ${tr.nodes[lca].v}，它的整棵子树就是答案。答案 = ${fmtLevel(sub)}。` })
  return steps
}
