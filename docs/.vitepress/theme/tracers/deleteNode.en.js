// (English narration)
import { makeRecorder, only } from './_kit.js'
import { withLang } from './_lang.js'
import { parse, clone, view, callStack, fmtLevel } from './_tree.js'

export const code = `class Solution:
    def findmin(self, root):
        while root.left:
            root = root.left
        return root

    def deleteNode(self, root: TreeNode, key: int) -> TreeNode:
        if not root:
            return root
        elif key < root.val:
            root.left = self.deleteNode(root.left, key)
        elif key > root.val:
            root.right = self.deleteNode(root.right, key)
        else:
            if not root.left and not root.right:
                root = None
            elif not root.left:
                root = root.right
            elif not root.right:
                root = root.left
            else:
                temp = self.findmin(root.right)
                root.val = temp.val
                root.right = self.deleteNode(root.right, temp.val)
        return root
`

function run({ root = '', key = 0 } = {}) {
  const tr0 = parse(root)
  if (tr0.error) return only([], tr0.error)
  const t = clone(tr0)
  const { steps, snap } = makeRecorder([])
  const vars = [{ name: 'key', value: String(key) }]
  if (t.root === null) {
    snap({ cells: [], ...view(t), vars, line: [8, 9], speaker: 'K', say: `Empty tree, nothing to delete. Answer = [] .`.replace(' .', '.') })
    return steps
  }
  const stack = []
  const S = (cur, extra, o) => {
    const marks = {}
    stack.forEach((id) => { marks[id] = 'warn' })
    Object.assign(marks, extra || {})
    if (cur !== null && !marks[cur]) marks[cur] = 'probe'
    return snap({ cells: [], ...view(t, { marks }), stack: callStack(stack.map((id) => `deleteNode(${t.nodes[id].v})`)), vars, ...o })
  }
  const del = (id, key) => {
    if (id === null) {
      S(null, {}, { line: [8, 9], speaker: 'K', mood: 'surprised', say: `Reached an empty spot without meeting ${key}: the number is not in the tree, nothing to delete, return None.` })
      return null
    }
    const n = t.nodes[id]
    stack.push(id)
    let res = id
    if (key < n.v) {
      S(id, {}, { line: [10, 11], speaker: 'K', say: `Arrive at ${n.v}. ${key} < ${n.v}, so the target is on the left: delete in the left subtree and attach what returns to the left of ${n.v}.` })
      const c = del(n.l, key)
      if (c !== n.l) {
        n.l = c
        stack.pop()
        S(null, {}, { line: 11, speaker: 'K', say: `Back at ${n.v}: the left is now the returned subtree (maybe empty, maybe the child that moved up).` })
        stack.push(id)
      }
    } else if (key > n.v) {
      S(id, {}, { line: [12, 13], speaker: 'K', say: `Arrive at ${n.v}. ${key} > ${n.v}, so the target is on the right: delete in the right subtree and attach what returns to the right of ${n.v}.` })
      const c = del(n.r, key)
      if (c !== n.r) {
        n.r = c
        stack.pop()
        S(null, {}, { line: 13, speaker: 'K', say: `Back at ${n.v}: the right is now the returned subtree (maybe empty, maybe the child that moved up).` })
        stack.push(id)
      }
    } else if (n.l === null && n.r === null) {
      S(id, { [id]: 'drop' }, { line: [14, 15, 16], speaker: 'K', mood: 'happy', say: `Found ${n.v}! It has no children, just delete it: return None so the parent empties this spot.` })
      res = null
    } else if (n.l === null || n.r === null) {
      const kid = n.l === null ? n.r : n.l
      S(id, { [id]: 'drop', [kid]: 'add' }, { line: [14, 17, 18, 19, 20], speaker: 'K', mood: 'happy', say: `Found ${n.v}! It has only a ${n.l === null ? 'right' : 'left'} child, ${t.nodes[kid].v}; let the child take its place: return that child and the parent catches it.` })
      res = kid
    } else {
      let s = n.r
      const path = [s]
      while (t.nodes[s].l !== null) { s = t.nodes[s].l; path.push(s) }
      const extra = { [id]: 'drop' }
      path.forEach((x) => { extra[x] = 'probe' })
      extra[s] = 'add'
      S(id, extra, { line: [21, 22], speaker: 'K', mood: 'surprised', say: `Found ${n.v}! With two children it cannot simply be removed. Find a successor: the smallest number in the right subtree, going left to the end (the yellow path), which is ${t.nodes[s].v}.` })
      const old = n.v
      n.v = t.nodes[s].v
      S(id, { [s]: 'add' }, { line: 23, speaker: 'K', say: `Change the value at ${old} to ${n.v} (the node stays, only the value changes). The right subtree still holds the original ${n.v}, which must now be deleted.` })
      const c = del(n.r, n.v)
      if (c !== n.r) n.r = c
      S(id, {}, { line: 24, speaker: 'K', mood: 'happy', say: `The ${n.v} in the right subtree is deleted, the takeover is complete.` })
    }
    stack.pop()
    return res
  }
  S(null, {}, { line: [7], speaker: 'K', say: `Delete ${key}. Step one: find it as in a binary search tree; step two: delete it so the tree remains a binary search tree.` })
  t.root = del(t.root, key)
  stack.length = 0
  S(null, {}, { line: 25, speaker: 'K', mood: 'happy', say: `Deletion done. In level order: Answer = ${fmtLevel(t)}.` })
  return steps
}

export const trace = withLang('en', run)
