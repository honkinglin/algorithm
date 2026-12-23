// (English narration)
import { makeRecorder, only } from './_kit.js'
import { withLang } from './_lang.js'
import { parse, view, queueView, fmt2 } from './_tree.js'

export const code = `class Solution:
    def levelOrder(self, root: Optional[TreeNode]) -> List[List[int]]:
        if not root:
            return []
        res = []
        queue = [root]
        while queue:
            level = []
            level_size = len(queue)
            for _ in range(level_size):
                node = queue.pop(0)
                level.append(node.val)
                if node.left:
                    queue.append(node.left)
                if node.right:
                    queue.append(node.right)
            res.append(level)
        return res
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
  const res = []
  const S = (cur, o) => {
    const marks = {}
    queue.forEach((id) => { marks[id] = 'warn' })
    Object.keys(done).forEach((id) => { marks[id] = 'add' })
    if (cur !== null) marks[cur] = 'probe'
    return snap({ cells: [], ...view(tr, { marks, notes: { ...notes } }), stack: queueView(queue.map(val)), vars: [{ name: 'res', value: fmt2(res) }], ...o })
  }
  S(null, { line: [3, 5, 6], speaker: 'K', say: 'A queue is a line: first in, first out. Put the root in; yellow nodes are waiting in line.' })
  let lv = 0
  while (queue.length) {
    lv++
    const size = queue.length
    const level = []
    S(null, { line: [7, 8, 9], speaker: 'K', say: `Level ${lv} begins. First count its nodes: level_size = ${size}. This round handles only these ${size}; their children line up behind for the next level.` })
    for (let k = 0; k < size; k++) {
      const id = queue.shift()
      level.push(val(id))
      const kids = [tr.nodes[id].l, tr.nodes[id].r].filter((c) => c !== null)
      queue.push(...kids)
      done[id] = true
      notes[id] = String(lv)
      S(id, { line: [10, 11, 12, 13, 14, 15, 16], speaker: 'K', vars: [{ name: 'level', value: '[' + level.join(',') + ']' }, { name: 'res', value: fmt2(res) }], say: `${val(id)} leaves the front and goes into level. ${kids.length ? `Its children ${kids.map(val).join(', ')} join the back.` : 'It has no children.'}` })
    }
    res.push(level)
    S(null, { line: 17, speaker: 'K', mood: 'happy', say: `This level is done: level = [${level.join(',')}], add it to res.` })
  }
  S(null, { line: 18, speaker: 'K', mood: 'happy', say: `The queue is empty, every level has been visited. Answer = ${fmt2(res)}.` })
  return steps
}

export const trace = withLang('en', run)
