// (English narration)
import { makeRecorder, only } from './_kit.js'
import { withLang } from './_lang.js'
import { parse, view, callStack } from './_tree.js'

export const code = `class Solution:
    def inorderTraversal(self, root: Optional[TreeNode]) -> List[int]:
        res = []
        def dfs(node):
            if node is None:
                return
            dfs(node.left)
            res.append(node.val)
            dfs(node.right)
        dfs(root)
        return res
`

function run({ root = '' } = {}) {
  const tr = parse(root)
  if (tr.error) return only([], tr.error)
  const { steps, snap } = makeRecorder([])
  const done = {}
  const order = {}
  const res = []
  const stack = []
  const S = (cur, o) => {
    const marks = {}
    stack.forEach((id) => { marks[id] = 'warn' })
    Object.keys(done).forEach((id) => { marks[id] = 'add' })
    if (cur !== null) marks[cur] = 'probe'
    return snap({ cells: [], ...view(tr, { marks, notes: { ...order } }), stack: callStack(stack.map((id) => `dfs(${tr.nodes[id].v})`)), vars: [{ name: 'res', value: '[' + res.join(',') + ']' }], ...o })
  }
  if (tr.root === null) {
    snap({ cells: [], ...view(tr), vars: [], line: [4, 5, 6], speaker: 'K', say: 'Empty tree, nothing visited. Answer = [].' })
    return steps
  }
  const rec = (id) => {
    const n = tr.nodes[id]
    stack.push(id)
    S(id, { line: [4, 7], speaker: 'K', say: `Arrive at ${n.v}. Inorder is left, root, right: ${n.l === null ? 'no left child to visit' : 'visit the whole left subtree first'}, then record ${n.v}.` })
    if (n.l !== null) rec(n.l)
    res.push(n.v)
    done[id] = true
    order[id] = String(res.length)
    S(id, { line: 8, speaker: 'K', mood: 'happy', say: `The left is done, record ${n.v} (the small number at the lower right is the recording order). res = [${res.join(',')}]. ${n.r === null ? 'No right child.' : 'Next the right subtree.'}` })
    if (n.r !== null) rec(n.r)
    stack.pop()
  }
  rec(tr.root)
  S(null, { line: [10, 11], speaker: 'K', mood: 'happy', say: `The whole tree is visited. Answer = [${res.join(',')}].` })
  return steps
}

export const trace = withLang('en', run)
