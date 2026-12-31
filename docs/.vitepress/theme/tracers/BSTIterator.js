// Leetcode 173 · 二叉搜索树迭代器
// 故事：只在栈里留下「左边这条路」，要下一个时弹一个、再铺它右子树的左路。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'
import { parse, view } from './_tree.js'

export const code = `class BSTIterator:
    def __init__(self, root: Optional[TreeNode]):
        self.stack = []
        self._push(root)

    def _push(self, node):
        while node:
            self.stack.append(node)
            node = node.left

    def next(self) -> int:
        node = self.stack.pop()
        self._push(node.right)
        return node.val

    def hasNext(self) -> bool:
        return bool(self.stack)
`

export function trace({ root = '', ops = '' } = {}) {
  const tr = parse(root)
  if (tr.error) return only([], tr.error)
  const list = Array.isArray(ops) ? ops : String(ops).match(/[a-zA-Z]+/g) || []
  const nexts = list.filter((o) => o === 'next').length
  if (!list.length || list.length > 24 || list.some((o) => o !== 'next' && o !== 'hasNext') || nexts > tr.nodes.length) return only([], T('ops 只写 next 和 hasNext，next 的次数不能超过节点数。', 'ops may only hold next and hasNext, with no more next calls than nodes.'))
  const { steps, snap } = makeRecorder([])
  const val = (id) => tr.nodes[id].v
  const stack = []
  const done = {}
  const out = []
  const S = (cur, o) => {
    const marks = {}
    stack.forEach((id) => { marks[id] = 'probe' })
    Object.keys(done).forEach((id) => { marks[id] = 'drop' })
    if (cur !== null) marks[cur] = 'add'
    return snap({ cells: [], ...view(tr, { marks }), stack: { items: stack.map(val), label: T('栈', 'stack') }, vars: [{ name: T('返回值', 'returned'), value: JSON.stringify(out) }], ...o })
  }
  const push = (id) => {
    const added = []
    while (id !== null) { stack.push(id); added.push(val(id)); id = tr.nodes[id].l }
    return added
  }
  const first = push(tr.root)
  S(null, { line: [3, 4, 7, 8, 9], speaker: 'K', say: first.length ? T(`初始化：从根一路向左压栈 [${first.join(',')}]，栈顶是最小值。`, `Setup: push the left path [${first.join(',')}], so the top is the smallest.`) : T('空树，栈是空的。', 'The tree is empty, so is the stack.') })
  for (const op of list) {
    if (op === 'hasNext') {
      out.push(stack.length > 0)
      S(null, { line: 17, speaker: 'K', say: stack.length ? T('hasNext：栈里还有节点，返回 true。', 'hasNext: the stack is not empty, so true.') : T('hasNext：栈空了，返回 false。', 'hasNext: the stack is empty, so false.') })
      continue
    }
    const id = stack.pop()
    out.push(val(id))
    done[id] = true
    S(id, { line: [12, 14], speaker: 'K', mood: 'happy', say: T(`next：弹出栈顶 ${val(id)}。`, `next: pop the top, ${val(id)}.`) })
    const added = push(tr.nodes[id].r)
    if (added.length) S(id, { line: [13, 7, 8, 9], speaker: 'K', say: T(`${val(id)} 有右子树，把它的左路 [${added.join(',')}] 压栈。`, `${val(id)} has a right subtree, so push its left path [${added.join(',')}].`) })
  }
  S(null, { line: 14, speaker: 'K', mood: 'happy', say: T(`调用结束。答案 = ${JSON.stringify(out)}。`, `All calls done. Answer = ${JSON.stringify(out)}.`) })
  return steps
}
