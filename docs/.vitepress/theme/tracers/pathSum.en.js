// (English narration)
import { makeRecorder, only } from './_kit.js'
import { withLang } from './_lang.js'
import { parse, view } from './_tree.js'
import { fmt2 } from './_tree.js'

export const code = `class Solution:
    def pathSum(self, root: Optional[TreeNode], targetSum: int) -> List[List[int]]:
        res = []
        def dfs(node: Optional[TreeNode], remaining: int, path: List[int]):
            if not node:
                return
            path.append(node.val)
            if not node.left and not node.right:
                if node.val == remaining:
                    res.append(list(path))
            dfs(node.left, remaining - node.val, path)
            dfs(node.right, remaining - node.val, path)
            path.pop()
        dfs(root, targetSum, [])
        return res
`

function run({ root = '', targetSum = 0 } = {}) {
  const tr = parse(root)
  if (tr.error) return only([], tr.error)
  const { steps, snap } = makeRecorder([])
  if (tr.root === null) {
    snap({ cells: [], ...view(tr), vars: [{ name: 'targetSum', value: targetSum }], line: [5, 6], speaker: 'K', say: 'Empty tree, no paths. Answer = [].' })
    return steps
  }
  const path = []
  const ids = []
  const res = []
  const good = {}
  const S = (cur, o) => {
    const marks = {}
    ids.forEach((id) => { marks[id] = 'warn' })
    Object.keys(good).forEach((id) => { marks[id] = 'add' })
    if (cur !== null) marks[cur] = good[cur] ? 'add' : 'probe'
    return snap({ cells: [], ...view(tr, { marks }), stack: { items: [...path], label: 'path', marks: path.length ? { [path.length - 1]: 'probe' } : {} }, vars: [{ name: 'res', value: fmt2(res) }], ...o })
  }
  const rec = (id, rem) => {
    const n = tr.nodes[id]
    path.push(n.v)
    ids.push(id)
    const leaf = n.l === null && n.r === null
    let say = `Enter ${n.v}: add it to path, still need ${rem}.`
    let line = [7]
    let mood = 'calm'
    if (leaf) {
      line = [7, 8, 9]
      if (n.v === rem) {
        res.push([...path])
        ids.forEach((i) => { good[i] = true })
        line = [7, 8, 9, 10]
        mood = 'happy'
        say += `It is a leaf and ${n.v} = ${rem}, exact! Copy the whole path [${path.join(',')}] (list(path)) into res.`
      } else say += `It is a leaf and ${n.v} ≠ ${rem}, not enough, this path does not count.`
    } else say += `Below ${n.v} we still need ${rem - n.v}.`
    S(id, { line, speaker: 'K', mood, say })
    if (n.l !== null) rec(n.l, rem - n.v)
    if (n.r !== null) rec(n.r, rem - n.v)
    path.pop()
    ids.pop()
    S(null, { line: 13, speaker: 'K', say: `Both sides of ${n.v} are done, erase ${n.v} from path (backtrack) and return to the node above.` })
  }
  rec(tr.root, targetSum)
  S(null, { line: [14, 15], speaker: 'K', mood: 'happy', say: `Every path has been walked. Answer = ${fmt2(res)}.` })
  return steps
}

export const trace = withLang('en', run)
