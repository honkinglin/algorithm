// (English narration)
import { makeRecorder, only } from './_kit.js'
import { withLang } from './_lang.js'
import { parse, view } from './_tree.js'

export const code = `class Solution:
    def binaryTreePaths(self, root: Optional[TreeNode]) -> List[str]:
        ans = []
        path = []
        def dfs(node):
            if not node:
                return
            path.append(str(node.val))
            if not node.left and not node.right:
                ans.append('->'.join(path))
            dfs(node.left)
            dfs(node.right)
            path.pop()
        dfs(root)
        return ans
`

function run({ root = '' } = {}) {
  const tr = parse(root)
  if (tr.error) return only([], tr.error)
  const { steps, snap } = makeRecorder([])
  if (tr.root === null) {
    snap({ cells: [], ...view(tr), vars: [], line: [6, 7], speaker: 'K', say: 'Empty tree, no paths. Answer = [].' })
    return steps
  }
  const path = []
  const ids = []
  const ans = []
  const good = {}
  const fmt = () => '[' + ans.map((s) => `"${s}"`).join(',') + ']'
  const S = (cur, o) => {
    const marks = {}
    ids.forEach((id) => { marks[id] = 'warn' })
    Object.keys(good).forEach((id) => { marks[id] = 'add' })
    if (cur !== null) marks[cur] = good[cur] ? 'add' : 'probe'
    return snap({ cells: [], ...view(tr, { marks }), stack: { items: [...path], label: 'path', marks: path.length ? { [path.length - 1]: 'probe' } : {} }, vars: [{ name: 'ans', value: fmt() }], ...o })
  }
  const rec = (id) => {
    const n = tr.nodes[id]
    path.push(String(n.v))
    ids.push(id)
    const leaf = n.l === null && n.r === null
    if (leaf) {
      ans.push(path.join('->'))
      good[id] = true
      S(id, { line: [8, 9, 10], speaker: 'K', mood: 'happy', say: `Enter ${n.v}, add it to path. It is a leaf, the path ends: join path with "->" to get "${path.join('->')}" and store it in ans.` })
    } else S(id, { line: [8], speaker: 'K', say: `Enter ${n.v}, add it to path: [${path.join(',')}]. It has children, keep going down.` })
    if (n.l !== null) rec(n.l)
    if (n.r !== null) rec(n.r)
    path.pop()
    ids.pop()
    S(null, { line: 13, speaker: 'K', say: `${n.v} is done, erase ${n.v} from path (backtrack) and return to the node above.` })
  }
  rec(tr.root)
  S(null, { line: [14, 15], speaker: 'K', mood: 'happy', say: `Every path has been walked. Answer = ${fmt()}.` })
  return steps
}

export const trace = withLang('en', run)
