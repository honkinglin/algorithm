// Leetcode 146 · LRU 缓存
// 故事：一个只有 capacity 个位置的「小书架」。左边是最久没翻过的书，右边是刚翻过的。
// 用过的书放到最右边；书架满了再放新书，就把最左边那本扔掉。哈希表负责 O(1) 找到书，双向链表负责 O(1) 挪书。
import { makeRecorder, only } from './_kit.js'

export const code = `class Node:
    def __init__(self, key, val):
        self.prev = None
        self.next = None
        self.key = key
        self.val = val
class LRUCache:
    def __init__(self, capacity: int):
        self.cap = capacity
        self.cache = {}
        self.head = Node(0, 0)
        self.tail = Node(0, 0)
        self.head.next = self.tail
        self.tail.prev = self.head
    def remove(self, node):
        prev, next = node.prev, node.next
        prev.next = next
        next.prev = prev
    def insert(self, node):
        prev, next = self.tail.prev, self.tail
        prev.next = node
        node.prev = prev
        node.next = next
        next.prev = node
    def get(self, key: int) -> int:
        if key in self.cache:
            self.remove(self.cache[key])
            self.insert(self.cache[key])
            return self.cache[key].val
        return -1
    def put(self, key: int, value: int) -> None:
        if key in self.cache:
            self.remove(self.cache[key])
        self.cache[key] = Node(key, value)
        self.insert(self.cache[key])
        if len(self.cache) > self.cap:
            lru = self.head.next
            self.remove(lru)
            del self.cache[lru.key]
`

function parseOps(input) {
  if (Array.isArray(input)) return input.map((o) => [...o])
  return String(input ?? '').split(/[;；\n]/).map((s) => s.trim().split(/[\s,，]+/)).filter((p) => p[0])
}

export function trace({ capacity = 0, ops = [] } = {}) {
  const list = parseOps(ops).map(([m, ...a]) => [String(m).toLowerCase(), ...a.map(Number)])
  if (!Number.isInteger(capacity) || capacity < 1 || capacity > 3) return only([], '容量 capacity 要在 1 到 3 之间。')
  if (!list.length) return only([], '请输入操作，用分号隔开，如 put 1 1;put 2 2;get 1。')
  if (list.length > 10) return only([], '最多 10 个操作。')
  if (list.some(([m, ...a]) => (m === 'put' ? a.length !== 2 : m === 'get' ? a.length !== 1 : true) || a.some((x) => !Number.isInteger(x)))) return only([], '操作写成「put 键 值」或「get 键」，用分号隔开。')
  const order = [] // [key, val]，左边最久没用
  const results = []
  const { steps, snap } = makeRecorder([])
  const res = () => results.map((r) => (r === null ? '—' : String(r)))
  const view = (marks = {}) => ({
    cells: res(),
    marks: results.length ? { [results.length - 1]: 'add' } : {},
    list: { label: '左：最久没用　右：最近用过', nodes: ['head', ...order.map(([k, v]) => `${k}:${v}`), 'tail'], marks: { 0: 'drop', [order.length + 1]: 'drop', ...Object.fromEntries(Object.entries(marks).map(([k, v]) => [Number(k) + 1, v])) }, pointers: [] },
  })
  const vars = () => [{ name: 'cache', value: `{${order.map(([k]) => k).join(',') || ' '}}` }]
  snap({ ...view(), vars: vars(), line: [8, 9, 10, 11, 12, 13, 14], speaker: 'K', say: `书架容量是 ${capacity}。一开始只有两个哨兵 head 和 tail（灰色），中间是空的。下面的数组记录每个操作的返回值（put 没有返回值，显示 —）。` })
  for (const [m, k, v] of list) {
    const idx = order.findIndex(([kk]) => kk === k)
    if (m === 'get') {
      if (idx < 0) {
        results.push(-1)
        snap({ ...view(), vars: vars(), line: [25, 26, 30], speaker: 'K', mood: 'surprised', say: `get(${k})：哈希表里没有 ${k}，返回 -1。` })
      } else {
        snap({ ...view({ [idx]: 'probe' }), vars: vars(), line: [25, 26], speaker: 'K', say: `get(${k})：哈希表里有，直接拿到节点 ${k}:${order[idx][1]}（O(1)）。因为刚用过，要把它挪到最右边。` })
        const [node] = order.splice(idx, 1)
        order.push(node)
        results.push(node[1])
        snap({ ...view({ [order.length - 1]: 'add' }), vars: vars(), line: [27, 28, 29], speaker: 'K', mood: 'happy', say: `把节点从原位置摘下来（remove），再接到 tail 前面（insert），现在它是最近使用的。返回 ${node[1]}。` })
      }
    } else {
      results.push(null)
      if (idx >= 0) {
        snap({ ...view({ [idx]: 'conflict' }), vars: vars(), line: [31, 32, 33], speaker: 'K', say: `put(${k}, ${v})：${k} 已经在书架上，先把旧节点 ${k}:${order[idx][1]} 摘掉。` })
        order.splice(idx, 1)
      }
      order.push([k, v])
      const over = order.length > capacity
      snap({ ...view({ [order.length - 1]: 'add', ...(over ? { 0: 'conflict' } : {}) }), vars: [{ name: 'cache', value: `{${order.map(([kk]) => kk).join(',')}}` }], line: [34, 35, ...(over ? [36] : [])], speaker: 'K', mood: over ? 'surprised' : 'happy', say: `新建节点 ${k}:${v} 接到最右边（最近使用）。${over ? `现在有 ${order.length} 个，超过容量 ${capacity}，最左边的 ${order[0][0]}:${order[0][1]} 最久没用，要被淘汰。` : `现在有 ${order.length} 个，没超过容量 ${capacity}。`}` })
      if (over) {
        const [old] = order.shift()
        snap({ ...view(), vars: vars(), line: [37, 38, 39], speaker: 'K', say: `摘掉 head 后面的第一个节点（key = ${old}），同时把它从哈希表里删掉。` })
      }
    }
  }
  snap({ ...view(), vars: vars(), line: [], speaker: 'K', mood: 'happy', say: `所有操作做完。答案 = ${JSON.stringify(results)}。` })
  return steps
}
