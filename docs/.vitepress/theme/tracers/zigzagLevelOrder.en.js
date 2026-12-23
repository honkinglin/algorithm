// (English narration)
import { makeRecorder, only } from './_kit.js'
import { withLang } from './_lang.js'
import { parse, view, queueView, fmt2 } from './_tree.js'

export const code = `class Solution:
    def zigzagLevelOrder(self, root: Optional[TreeNode]) -> List[List[int]]:
        if not root:
            return []
        ans = []
        queue = [root]
        even = False
        while queue:
            nxt = []
            vals = []
            for node in queue:
                vals.append(node.val)
                if node.left:
                    nxt.append(node.left)
                if node.right:
                    nxt.append(node.right)
            queue = nxt
            ans.append(vals[::-1] if even else vals)
            even = not even
        return ans
`

function run({ root = '' } = {}) {
  const tr = parse(root)
  if (tr.error) return only([], tr.error)
  const { steps, snap } = makeRecorder([])
  if (tr.root === null) {
    snap({ cells: [], ...view(tr), vars: [], line: [3, 4], speaker: 'K', say: 'Empty tree, no levels. Answer = [].' })
    return steps
  }
  const val = (id) => tr.nodes[id].v
  const done = {}
  const notes = {}
  let queue = [tr.root]
  const ans = []
  let even = false
  const S = (cur, o) => {
    const marks = {}
    queue.forEach((id) => { marks[id] = 'probe' })
    Object.keys(done).forEach((id) => { marks[id] = 'add' })
    return snap({ cells: [], ...view(tr, { marks, notes: { ...notes } }), stack: queueView(queue.map(val), 'this level, queue'), vars: [{ name: 'ans', value: fmt2(ans) }, { name: 'even', value: even ? 'True' : 'False' }], ...o })
  }
  let lv = 0
  S(null, { line: [3, 5, 6, 7], speaker: 'K', say: 'As in 102, each level is handled as a whole: queue holds all the nodes of this level. even records whether to reverse it, starting False (read left to right).' })
  while (queue.length) {
    lv++
    const vals = queue.map(val)
    const nxt = []
    for (const id of queue) {
      const n = tr.nodes[id]
      if (n.l !== null) nxt.push(n.l)
      if (n.r !== null) nxt.push(n.r)
    }
    S(null, { line: [8, 9, 10, 11, 12, 13, 14, 15], speaker: 'K', vars: [{ name: 'vals', value: '[' + vals.join(',') + ']' }, { name: 'nxt', value: '[' + nxt.map(val).join(',') + ']' }, { name: 'even', value: even ? 'True' : 'False' }], say: `Level ${lv}: reading left to right gives vals = [${vals.join(',')}], collecting their children into nxt = [${nxt.map(val).join(',')}].` })
    const cur = queue
    queue = nxt
    const out = even ? [...vals].reverse() : vals
    cur.forEach((id, i) => { done[id] = true; notes[id] = String((even ? cur.length - i : i + 1)) })
    ans.push(out)
    const wasEven = even
    even = !even
    S(null, { line: [16, 17, 18], speaker: 'K', mood: wasEven ? 'surprised' : 'calm', vars: [{ name: 'ans', value: fmt2(ans) }, { name: 'even', value: even ? 'True' : 'False' }], say: wasEven ? `even is True: reverse this level to [${out.join(',')}] (the small number at the lower right is the reading order). even goes back to False.` : `even is False: keep this level as [${out.join(',')}]. even becomes True, so the next level is reversed.` })
  }
  S(null, { line: 19, speaker: 'K', mood: 'happy', say: `The queue is empty. Answer = ${fmt2(ans)}.` })
  return steps
}

export const trace = withLang('en', run)
