// Leetcode 1110 · 删点成林
// 故事：从下往上，要删的节点被「拔走」，它留下的孩子各自自立门户，成为森林里新的一棵树的根。
import { makeRecorder, only } from './_kit.js'
import { parse, view, T, callStack, clone, subtreeOf, fmtLevel } from './_tree.js'

export const code = `class Solution:
    def delNodes(self, root: Optional[TreeNode], to_delete: List[int]) -> List[TreeNode]:
        result = []
        delete_set = set(to_delete)
        def dfs(node):
            if not node:
                return None
            node.left = dfs(node.left)
            node.right = dfs(node.right)
            if node.val in delete_set:
                if node.left:
                    result.append(node.left)
                if node.right:
                    result.append(node.right)
                return None
            return node
        if dfs(root):
            result.append(root)
        return result
`

export function trace({ root = '', to_delete = [] } = {}) {
  const t0 = parse(root)
  if (t0.error) return only([], t0.error)
  const vars0 = [{ name: 'to_delete', value: '[' + to_delete.join(',') + ']' }]
  const { steps, snap } = makeRecorder([])
  if (t0.root === null) {
    snap({ cells: [], ...view(t0), vars: vars0, line: [6, 7], speaker: 'K', say: '空树，没有森林。答案 = []。' })
    return steps
  }
  const tr = clone(t0)
  const del = new Set(to_delete)
  const stack = []
  const result = []
  const S = (cur, extra, o) => {
    const marks = {}
    stack.forEach((id) => { marks[id] = 'warn' })
    result.forEach((id) => { marks[id] = 'add' })
    Object.assign(marks, extra || {})
    if (cur !== null && !marks[cur]) marks[cur] = 'probe'
    const labels = result.map((id) => ({ name: '根', id }))
    return snap({ cells: [], ...view(tr, { marks, labels }), stack: callStack(stack.map((id) => `dfs(${tr.nodes[id].v})`)), vars: [...vars0, { name: 'result', value: '[' + result.map((id) => tr.nodes[id].v).join(',') + ']' }], ...o })
  }
  S(null, {}, { line: [3, 4], speaker: 'K', say: `要删掉值在 [${to_delete.join(', ')}] 里的节点。节点被删掉后，它的左右孩子就和上面断开了，各自成为森林里新一棵树的根。从下往上处理：先处理孩子，再决定自己。` })
  const dfs = (id) => {
    const n = tr.nodes[id]
    stack.push(id)
    S(id, {}, { line: [7, 8], speaker: 'K', say: `来到 ${n.v}：先把左右两边处理好。` })
    if (n.l !== null) n.l = dfs(n.l)
    if (n.r !== null) n.r = dfs(n.r)
    if (del.has(n.v)) {
      const added = []
      if (n.l !== null) { result.push(n.l); added.push(tr.nodes[n.l].v) }
      if (n.r !== null) { result.push(n.r); added.push(tr.nodes[n.r].v) }
      S(id, { [id]: 'drop' }, { line: [9, 10, 11, 12, 13, 14], speaker: 'K', mood: 'surprised', say: `回到 ${n.v}：它在删除名单里，要删掉！${added.length ? `它的孩子 ${added.join('、')} 失去了父亲，自己成为新一棵树的根，放进 result。` : '它没有孩子，直接消失。'}返回 None。` })
      stack.pop()
      return null
    }
    S(id, {}, { line: [9, 15], speaker: 'K', say: `回到 ${n.v}：不在删除名单里，保留。` })
    stack.pop()
    return id
  }
  const r = dfs(tr.root)
  stack.length = 0
  if (r !== null) result.push(r)
  const trees = result.map((id) => subtreeOf(tr, id))
  snap({ cells: [], trees: trees.map((t, i) => T(t, { label: `第 ${i + 1} 棵`, marks: Object.fromEntries(t.nodes.map((_, k) => [k, 'add'])) })), vars: vars0, line: [16, 17, 18], speaker: 'K', mood: 'happy', say: r !== null ? `根节点 ${tr.nodes[r].v} 没被删，它也是一棵树的根，放进 result。森林完成了：${trees.length} 棵树。答案 = [${trees.map(fmtLevel).join(',')}]。` : `根节点被删了，不再加入。森林完成了：${trees.length} 棵树。答案 = [${trees.map(fmtLevel).join(',')}]。` })
  return steps
}
