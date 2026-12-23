// (English narration)
import { makeRecorder, only } from './_kit.js'
import { withLang } from './_lang.js'
import { parse, T, callStack, clone } from './_tree.js'

export const code = `class Solution:
    def getTargetCopy(self, original: TreeNode, cloned: TreeNode, target: TreeNode) -> TreeNode:
        def dfs(o, c):
            if not o:
                return None
            if o == target:
                return c
            left = dfs(o.left, c.left)
            if left:
                return left
            return dfs(o.right, c.right)
        return dfs(original, cloned)
`

function run({ original = '', target = 0 } = {}) {
  const t = parse(original)
  if (t.error) return only([], t.error)
  const ti = t.nodes.findIndex((n) => n.v === target)
  if (t.root === null || ti < 0) return only([], 'target must be the value of a node in the tree.')
  const cl = clone(t)
  const { steps, snap } = makeRecorder([])
  const stack = []
  const dead = {}
  const S = (cur, found, o) => {
    const mk = (k) => {
      const marks = {}
      Object.keys(dead).forEach((id) => { marks[id] = 'drop' })
      stack.forEach((id) => { marks[id] = 'warn' })
      if (cur !== null) marks[cur] = found ? 'add' : 'probe'
      return T(k ? cl : t, k ? { label: 'cloned (the copy)', marks } : { label: 'original (the source)', marks, labels: [{ name: 'target', id: ti }] })
    }
    return snap({ cells: [], trees: [mk(0), mk(1)], stack: callStack(stack.map((id) => `dfs(${t.nodes[id].v})`)), vars: [{ name: 'target', value: target }], ...o })
  }
  S(null, false, { line: [3], speaker: 'K', say: `The original tree has target = ${target}; find the node at the same position in the copy. The trees are identical, so walk both together: left in the original means left in the copy, right means right. When the original hits target, the same position in the copy is the result.` })
  let ans = null
  const dfs = (id) => {
    if (id === null) return false
    const n = t.nodes[id]
    stack.push(id)
    if (id === ti) {
      ans = id
      S(id, true, { line: [5, 6], speaker: 'K', mood: 'happy', say: `The original reaches ${n.v}: that is target! The node at the same position in the copy (also ${n.v}) is the result.` })
      stack.pop()
      return true
    }
    S(id, false, { line: [5, 7], speaker: 'K', say: `Both reach ${n.v}: this is not target in the original, ${n.l === null ? 'and there is no left child' : 'search left together first'}.` })
    if (dfs(n.l)) { stack.pop(); return true }
    if (dfs(n.r)) { stack.pop(); return true }
    dead[id] = true
    stack.pop()
    return false
  }
  dfs(t.root)
  stack.length = 0
  S(ans, true, { line: [11], speaker: 'K', mood: 'happy', say: `Found the node at the same position in the copy. Answer = ${t.nodes[ans].v}.` })
  return steps
}

export const trace = withLang('en', run)
