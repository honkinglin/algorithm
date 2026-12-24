// Leetcode 138 · 随机链表的复制
// 故事：先给每个人做一个空白分身并登记在册，再照着原主的两根线给分身连线。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def copyRandomList(self, head: 'Optional[Node]') -> 'Optional[Node]':
        copy = {None: None}
        node = head
        while node:
            copy[node] = Node(node.val)
            node = node.next
        node = head
        while node:
            copy[node].next = copy[node.next]
            copy[node].random = copy[node.random]
            node = node.next
        return copy[head]
`

export function trace({ vals = [], random = [] } = {}) {
  const n = vals.length
  if (n > 6) return only([], T('最多 6 个节点。', 'At most 6 nodes.'))
  if (random.length !== n || random.some((r) => !Number.isInteger(r) || r < -1 || r >= n)) return only([], T('random 要和节点一样多，每项是 -1（指向空）或节点下标。', 'random needs one entry per node: -1 (null) or a node index.'))
  const { steps, snap } = makeRecorder([])
  const nodes = vals.map(String)
  const copyNext = vals.map(() => -1)
  const copyRand = vals.map(() => '')
  let made = 0
  const show = (r) => (r === -1 ? 'None' : String(r))
  const S = (i, o) => {
    const ptr = [{ name: 'node', index: i === null ? n : i }]
    const cols = n ? vals.map((_, k) => k) : false
    snap({
      cells: [],
      vars: [],
      lists: [
        { label: T('原链表', 'original'), nodes, pointers: ptr },
        { label: T('分身', 'copy'), nodes: nodes.slice(0, made), next: copyNext.slice(0, made), marks: i !== null && i < made ? { [i]: 'probe' } : {} },
      ],
      table: n ? { cols, rows: [{ label: 'random', cells: random.map(show), marks: i === null ? {} : { [i]: 'probe' } }, { label: T('分身', 'copy'), cells: [...copyRand], marks: i === null ? {} : { [i]: 'add' } }] } : undefined,
      ...o,
    })
  }
  S(null, { line: 3, speaker: 'K', say: T('表格里是每个节点的 random 指向哪个下标。copy 这本花名册记着「原节点 → 分身」。', 'The table shows which index each random points to. The copy map records original node to clone.') })
  for (let i = 0; i < n; i++) {
    made = i + 1
    S(i, { line: [5, 6, 7], speaker: 'K', say: T(`第一遍：给下标 ${i} 做分身，值是 ${nodes[i]}，先不连线。`, `Pass one: clone index ${i} with value ${nodes[i]}, with no links yet.`) })
  }
  for (let i = 0; i < n; i++) {
    copyNext[i] = i + 1 < n ? i + 1 : null
    copyRand[i] = show(random[i])
    S(i, { line: [9, 10, 11, 12], speaker: 'K', say: random[i] === -1 ? T(`第二遍：分身 ${i} 接好 next；原主的 random 是空，分身也是空。`, `Pass two: link next of clone ${i}; the original random is null, so the clone's is too.`) : T(`第二遍：分身 ${i} 接好 next，random 指向分身 ${random[i]}。`, `Pass two: link next of clone ${i}, and point its random at clone ${random[i]}.`) })
  }
  const res = vals.map((v, i) => [v, random[i] === -1 ? null : random[i]])
  S(null, { line: 13, speaker: 'K', mood: 'happy', say: T(`分身链表和原链表结构一样，但节点全是新的。答案 = ${JSON.stringify(res)}。`, `The copy has the same shape but is made entirely of new nodes. Answer = ${JSON.stringify(res)}.`) })
  return steps
}
