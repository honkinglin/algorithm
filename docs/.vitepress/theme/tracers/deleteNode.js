// Leetcode 450 · 删除二叉搜索树中的节点
// 故事：先像 700 题一样找到它。没孩子直接拿掉；一个孩子就让孩子顶上；两个孩子就找右边最小的接班人。
import { makeRecorder, only } from './_kit.js'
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

export function trace({ root = '', key = 0 } = {}) {
  const tr0 = parse(root)
  if (tr0.error) return only([], tr0.error)
  const t = clone(tr0)
  const { steps, snap } = makeRecorder([])
  const vars = [{ name: 'key', value: String(key) }]
  if (t.root === null) {
    snap({ cells: [], ...view(t), vars, line: [8, 9], speaker: 'K', say: `空树，没有什么可删的。答案 = [] 。`.replace(' 。', '。') })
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
      S(null, {}, { line: [8, 9], speaker: 'K', mood: 'surprised', say: `走到了空位，没遇到 ${key}：树里没有这个数，什么也不用删，返回 None。` })
      return null
    }
    const n = t.nodes[id]
    stack.push(id)
    let res = id
    if (key < n.v) {
      S(id, {}, { line: [10, 11], speaker: 'K', say: `来到 ${n.v}。${key} < ${n.v}，要删的在左边，去左子树删，并把返回的结果接回 ${n.v} 的左边。` })
      const c = del(n.l, key)
      if (c !== n.l) {
        n.l = c
        stack.pop()
        S(null, {}, { line: 11, speaker: 'K', say: `回到 ${n.v}：左边换成了新返回的子树（可能是空，也可能是顶上来的孩子）。` })
        stack.push(id)
      }
    } else if (key > n.v) {
      S(id, {}, { line: [12, 13], speaker: 'K', say: `来到 ${n.v}。${key} > ${n.v}，要删的在右边，去右子树删，并把返回的结果接回 ${n.v} 的右边。` })
      const c = del(n.r, key)
      if (c !== n.r) {
        n.r = c
        stack.pop()
        S(null, {}, { line: 13, speaker: 'K', say: `回到 ${n.v}：右边换成了新返回的子树（可能是空，也可能是顶上来的孩子）。` })
        stack.push(id)
      }
    } else if (n.l === null && n.r === null) {
      S(id, { [id]: 'drop' }, { line: [14, 15, 16], speaker: 'K', mood: 'happy', say: `找到了 ${n.v}！它没有孩子，直接删掉：返回 None，让父亲把这个位置清空。` })
      res = null
    } else if (n.l === null || n.r === null) {
      const kid = n.l === null ? n.r : n.l
      S(id, { [id]: 'drop', [kid]: 'add' }, { line: [14, 17, 18, 19, 20], speaker: 'K', mood: 'happy', say: `找到了 ${n.v}！它只有${n.l === null ? '右' : '左'}孩子 ${t.nodes[kid].v}，让孩子顶替它的位置：返回这个孩子，父亲接住它。` })
      res = kid
    } else {
      let s = n.r
      const path = [s]
      while (t.nodes[s].l !== null) { s = t.nodes[s].l; path.push(s) }
      const extra = { [id]: 'drop' }
      path.forEach((x) => { extra[x] = 'probe' })
      extra[s] = 'add'
      S(id, extra, { line: [21, 22], speaker: 'K', mood: 'surprised', say: `找到了 ${n.v}！它有两个孩子，不能直接拿掉。找接班人：右子树里最小的数，也就是一路往左走到底（黄色这条路），是 ${t.nodes[s].v}。` })
      const old = n.v
      n.v = t.nodes[s].v
      S(id, { [s]: 'add' }, { line: 23, speaker: 'K', say: `把 ${old} 的位置改成 ${n.v}（节点位置不动，只换值）。现在右子树里还有一个原来的 ${n.v}，要把它删掉。` })
      const c = del(n.r, n.v)
      if (c !== n.r) n.r = c
      S(id, {}, { line: 24, speaker: 'K', mood: 'happy', say: `右子树里的 ${n.v} 删掉了，接班完成。` })
    }
    stack.pop()
    return res
  }
  S(null, {}, { line: [7], speaker: 'K', say: `要删掉 ${key}。第一步：像在二叉搜索树里查找一样找到它；第二步：删掉它，并保证删完以后仍然是二叉搜索树。` })
  t.root = del(t.root, key)
  stack.length = 0
  S(null, {}, { line: 25, speaker: 'K', mood: 'happy', say: `删除完成。按层序写出来：答案 = ${fmtLevel(t)}。` })
  return steps
}
