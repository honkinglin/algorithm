// Leetcode 237 · 删除链表中的节点
// 故事：拿不到前一个人，就自己「变成」后一个人，再让后一个人离队。
import { makeRecorder, only } from './_kit.js'
import { chain, ptr, view, walk } from './_list.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def deleteNode(self, node):
        node.val = node.next.val
        node.next = node.next.next
`

export function trace({ head = [], node = 0 } = {}) {
  const i = head.indexOf(node)
  if (head.length < 2 || head.length > 8 || i < 0 || i === head.length - 1) return only([], T('链表要有 2 到 8 个节点，node 要在链表里，而且不能是最后一个。', 'The list needs 2 to 8 nodes, and node must be in it but not at the tail.'))
  const nodes = head.map(String)
  const nx = chain(nodes.length)
  const { steps, snap } = makeRecorder([])
  const S = (o) => snap({ cells: [], ...o })
  S({ ...view(nodes, nx, { marks: { [i]: 'conflict' }, pointers: [ptr('node', i)] }), line: 2, speaker: 'K', say: T(`要删掉值为 ${node} 的节点。可是只拿到了它自己，拿不到它前面的节点。`, `Delete the node holding ${node}. We only get that node, never the one before it.`) })
  nodes[i] = nodes[i + 1]
  S({ ...view(nodes, nx, { marks: { [i]: 'add', [i + 1]: 'warn' }, pointers: [ptr('node', i)] }), line: 3, speaker: 'K', say: T(`换个办法：把后一个节点的值 ${nodes[i]} 抄到自己身上。现在链表里有两个挨着的 ${nodes[i]}。`, `Another way: copy the next value ${nodes[i]} onto this node. Now two neighbours both hold ${nodes[i]}.`) })
  nx[i] = nx[i + 1]
  S({ ...view(nodes, nx, { marks: { [i]: 'add', [i + 1]: 'drop' }, pointers: [ptr('node', i)], hot: [i] }), line: 4, speaker: 'K', say: T('让自己的 next 跳过后一个节点，多出来的那个就离队了。', 'Point next past the following node, and the duplicate leaves the line.') })
  const out = walk(nodes, nx, 0).join(',')
  S({ ...view(nodes, nx, { marks: { [i + 1]: 'drop' } }), line: 4, speaker: 'K', mood: 'happy', say: T(`从外面看，就像要删的节点消失了。答案 = [${out}]。`, `From outside it looks as if the target vanished. Answer = [${out}].`) })
  return steps
}
