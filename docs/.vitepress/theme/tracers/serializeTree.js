// Leetcode 297 · 二叉树的序列化与反序列化
// 故事：把树念成一串口令，空位念「#」；对方按同样的顺序听，就能原样搭回来。
import { makeRecorder, only } from './_kit.js'
import { parse, view, fmtLevel } from './_tree.js'
import { T } from './_lang.js'

export const code = `class Codec:
    def serialize(self, root):
        out = []
        def dfs(node):
            if not node:
                out.append('#')
                return
            out.append(str(node.val))
            dfs(node.left)
            dfs(node.right)
        dfs(root)
        return ','.join(out)

    def deserialize(self, data):
        vals = iter(data.split(','))
        def build():
            v = next(vals)
            if v == '#':
                return None
            node = TreeNode(int(v))
            node.left = build()
            node.right = build()
            return node
        return build()
`

export function trace({ root = [] } = {}) {
  const t = parse(root)
  if (t.error) return only([], t.error)
  if (t.nodes.length > 7) return only([], T('为了动画不太长，最多 7 个节点。', 'To keep the animation short, at most 7 nodes.'))
  const { steps, snap } = makeRecorder([])
  const out = []
  const tokens = () => ({ cols: false, rows: [{ label: T('口令', 'data'), cells: out.length ? [...out] : ['-'], marks: out.length ? { [out.length - 1]: 'add' } : {} }] })
  snap({ cells: [], vars: [], ...view(t), table: tokens(), line: [3, 11], speaker: 'K', say: T('序列化：按「自己、左、右」的顺序念，空位也要念出来。', 'Serialize in the order node, left, right, and announce empty spots too.') })
  const write = (id) => {
    if (id === null) {
      out.push('#')
      snap({ cells: [], vars: [], ...view(t), table: tokens(), line: [5, 6, 7], speaker: 'K', say: T('这里是空位，记一个 #。', 'An empty spot: write #.') })
      return
    }
    out.push(String(t.nodes[id].v))
    snap({ cells: [], vars: [], ...view(t, { marks: { [id]: 'probe' } }), table: tokens(), line: [8, 9, 10], speaker: 'K', say: T(`记下节点 ${t.nodes[id].v}，接着去左边、右边。`, `Write node ${t.nodes[id].v}, then visit left and right.`) })
    write(t.nodes[id].l)
    write(t.nodes[id].r)
  }
  write(t.root)
  const made = { nodes: [], root: null }
  let i = 0
  const readTable = () => ({ cols: false, rows: [{ label: T('口令', 'data'), cells: [...out], marks: Object.fromEntries(out.map((_, k) => [k, k < i - 1 ? 'drop' : k === i - 1 ? 'probe' : null]).filter((e) => e[1])) }] })
  const read = (parent, side) => {
    const v = out[i++]
    if (v === '#') {
      snap({ cells: [], vars: [], ...view(made), table: readTable(), line: [17, 18, 19], speaker: 'K', say: T('读到 #：这个位置是空的，返回。', 'Read #: this spot is empty, return.') })
      return
    }
    const id = made.nodes.length
    made.nodes.push({ v: Number(v), l: null, r: null })
    if (parent === null) made.root = id
    else made.nodes[parent][side] = id
    snap({ cells: [], vars: [], ...view(made, { marks: { [id]: 'add' } }), table: readTable(), line: [17, 20, 21, 22], speaker: 'K', say: T(`读到 ${v}：建一个节点，再依次搭它的左、右子树。`, `Read ${v}: create a node, then build its left and right subtrees.`) })
    read(id, 'l')
    read(id, 'r')
  }
  read(null, null)
  snap({ cells: [], vars: [], ...view(made), table: readTable(), line: 24, speaker: 'K', mood: 'happy', say: T(`口令读完，树原样搭回来了。答案 = ${fmtLevel(made)}。`, `All data read and the tree is rebuilt exactly. Answer = ${fmtLevel(made)}.`) })
  return steps
}
