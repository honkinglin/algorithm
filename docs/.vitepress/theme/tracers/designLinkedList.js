// Leetcode 707 · 设计链表
// 故事：排队管理员：队伍最前面放一个哨兵 D，所有操作都变成「找到前一个人，改一下手」。
import { makeRecorder, only } from './_kit.js'
import { chain, ptr, view, walk } from './_list.js'
import { T } from './_lang.js'

export const code = `class MyLinkedList:
    def __init__(self):
        self.dummy = ListNode(0)
        self.size = 0
    def get(self, index):
        if index < 0 or index >= self.size:
            return -1
        cur = self.dummy.next
        for _ in range(index):
            cur = cur.next
        return cur.val
    def addAtHead(self, val):
        self.addAtIndex(0, val)
    def addAtTail(self, val):
        self.addAtIndex(self.size, val)
    def addAtIndex(self, index, val):
        if index > self.size:
            return
        prev = self.dummy
        for _ in range(max(index, 0)):
            prev = prev.next
        prev.next = ListNode(val, prev.next)
        self.size += 1
    def deleteAtIndex(self, index):
        if index < 0 or index >= self.size:
            return
        prev = self.dummy
        for _ in range(index):
            prev = prev.next
        prev.next = prev.next.next
        self.size -= 1
`

const NAMES = { h: 'addAtHead', t: 'addAtTail', i: 'addAtIndex', g: 'get', d: 'deleteAtIndex' }
// 输入框里写 "h1;t3;i1,2;g1;d1"；校验器直接给 [['addAtHead', 1], …]
export function parseOps(v) {
  if (Array.isArray(v)) return v
  return String(v ?? '').split(/[;；]/).map((s) => s.trim()).filter(Boolean).map((s) => [NAMES[s[0]], ...(s.slice(1).match(/-?\d+/g) || []).map(Number)])
}

export function trace({ ops = [] } = {}) {
  const list = parseOps(ops)
  if (!list.length || list.length > 10 || list.some(([f, ...a]) => !f || a.length !== (f === 'addAtIndex' ? 2 : 1))) return only([], T('操作写成 h1;t3;i1,2;g1;d1（头插、尾插、按位插、读取、删除），最多 10 个。', 'Write operations like h1;t3;i1,2;g1;d1 (add head, add tail, add at index, get, delete), at most 10.'))
  const nodes = ['D']
  const nx = [null]
  const { steps, snap } = makeRecorder([])
  const got = []
  const size = () => walk(nodes, nx, 0).length - 1
  const at = (k) => { let p = 0; for (let j = 0; j < k; j++) p = nx[p]; return p }
  const gone = new Set()
  const S = (marks, pointers, o) => {
    const m = { 0: 'ext', ...marks }
    gone.forEach((i) => { m[i] = 'drop' })
    snap({ cells: [], ...view(nodes, nx, { marks: m, pointers }), vars: [{ name: 'size', value: size() }], ...o })
  }
  S({}, [], { line: [2, 3, 4], speaker: 'K', say: T('D 是哨兵（dummy），永远站在最前面，这样在头部插入和删除也有「前一个人」。', 'D is the dummy that always stands in front, so inserting and deleting at the head also has a node before it.') })
  for (const [f, a, b] of list) {
    if (f === 'get') {
      if (a < 0 || a >= size()) {
        got.push(-1)
        S({}, [], { line: [5, 6, 7], speaker: 'K', mood: 'surprised', say: T(`get(${a})：下标越界，返回 -1。`, `get(${a}): the index is out of range, return -1.`) })
      } else {
        const c = at(a + 1)
        got.push(Number(nodes[c]))
        S({ [c]: 'probe' }, [ptr('cur', c)], { line: [8, 9, 10, 11], speaker: 'K', say: T(`get(${a})：从第一个人往后走 ${a} 步，读到 ${nodes[c]}。`, `get(${a}): walk ${a} step${a === 1 ? '' : 's'} from the first node and read ${nodes[c]}.`) })
      }
      continue
    }
    got.push(null)
    if (f === 'deleteAtIndex') {
      if (a < 0 || a >= size()) {
        S({}, [], { line: [24, 25, 26], speaker: 'K', mood: 'surprised', say: T(`deleteAtIndex(${a})：下标越界，什么都不做。`, `deleteAtIndex(${a}): out of range, do nothing.`) })
        continue
      }
      const p = at(a)
      const x = nx[p]
      nx[p] = nx[x]
      gone.add(x)
      S({ [p]: 'probe' }, [ptr('prev', p)], { line: [27, 28, 29, 30, 31], speaker: 'K', say: T(`deleteAtIndex(${a})：prev 停在要删的人前面，拉住他后面的人，${nodes[x]} 离队。`, `deleteAtIndex(${a}): prev stops just before the target and reaches past it; ${nodes[x]} leaves.`) })
      continue
    }
    const index = f === 'addAtHead' ? 0 : f === 'addAtTail' ? size() : a
    const val = f === 'addAtIndex' ? b : a
    const call = f === 'addAtIndex' ? `${f}(${a}, ${b})` : `${f}(${a})`
    if (index > size()) {
      S({}, [], { line: [16, 17, 18], speaker: 'K', mood: 'surprised', say: T(`${call}：下标超过长度，不插入。`, `${call}: the index is past the length, so nothing is inserted.`) })
      continue
    }
    const p = at(Math.max(index, 0))
    const id = nodes.length
    nodes.push(String(val))
    nx.push(nx[p])
    nx[p] = id
    S({ [p]: 'probe', [id]: 'add' }, [ptr('prev', p)], { line: [19, 20, 21, 22, 23], speaker: 'K', mood: 'happy', say: T(`${call}：prev 走到插入位置前面，新节点 ${val} 接在它后面。`, `${call}: prev walks to just before the spot, and the new node ${val} goes after it.`) })
  }
  const out = JSON.stringify(got)
  S({}, [], { line: 11, speaker: 'K', mood: 'happy', say: T(`操作做完了。按顺序记下每个操作的返回值（没有返回值的操作留空位）。答案 = ${out}。`, `All operations are done. Listing each return value in order (a blank when there is none). Answer = ${out}.`) })
  return steps
}
