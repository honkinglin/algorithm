// (English narration)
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
  if (!Number.isInteger(capacity) || capacity < 1 || capacity > 3) return only([], 'capacity must be between 1 and 3.')
  if (!list.length) return only([], 'Please enter operations separated by semicolons, e.g. put 1 1;put 2 2;get 1.')
  if (list.length > 10) return only([], 'At most 10 operations.')
  if (list.some(([m, ...a]) => (m === 'put' ? a.length !== 2 : m === 'get' ? a.length !== 1 : true) || a.some((x) => !Number.isInteger(x)))) return only([], 'Write operations as “put key value” or “get key”, separated by semicolons.')
  const order = [] // [key, val]，左边最久没用
  const results = []
  const { steps, snap } = makeRecorder([])
  const res = () => results.map((r) => (r === null ? '—' : String(r)))
  const view = (marks = {}) => ({
    cells: res(),
    marks: results.length ? { [results.length - 1]: 'add' } : {},
    list: { label: 'left: least recent · right: most recent', nodes: ['head', ...order.map(([k, v]) => `${k}:${v}`), 'tail'], marks: { 0: 'drop', [order.length + 1]: 'drop', ...Object.fromEntries(Object.entries(marks).map(([k, v]) => [Number(k) + 1, v])) }, pointers: [] },
  })
  const vars = () => [{ name: 'cache', value: `{${order.map(([k]) => k).join(',') || ' '}}` }]
  snap({ ...view(), vars: vars(), line: [8, 9, 10, 11, 12, 13, 14], speaker: 'K', say: `The shelf holds ${capacity}. At first there are only the two sentinels head and tail (grey) with nothing between. The array below records each operation's return value (put has none, shown as -).` })
  for (const [m, k, v] of list) {
    const idx = order.findIndex(([kk]) => kk === k)
    if (m === 'get') {
      if (idx < 0) {
        results.push(-1)
        snap({ ...view(), vars: vars(), line: [25, 26, 30], speaker: 'K', mood: 'surprised', say: `get(${k}): ${k} is not in the hash table, return -1.` })
      } else {
        snap({ ...view({ [idx]: 'probe' }), vars: vars(), line: [25, 26], speaker: 'K', say: `get(${k}): found in the hash table, so we reach node ${k}:${order[idx][1]} directly (O(1)). It was just used, so move it to the far right.` })
        const [node] = order.splice(idx, 1)
        order.push(node)
        results.push(node[1])
        snap({ ...view({ [order.length - 1]: 'add' }), vars: vars(), line: [27, 28, 29], speaker: 'K', mood: 'happy', say: `Unhook the node (remove) and hook it before tail (insert); now it is the most recently used. Return ${node[1]}.` })
      }
    } else {
      results.push(null)
      if (idx >= 0) {
        snap({ ...view({ [idx]: 'conflict' }), vars: vars(), line: [31, 32, 33], speaker: 'K', say: `put(${k}, ${v}): ${k} is already on the shelf, so first unhook the old node ${k}:${order[idx][1]}.` })
        order.splice(idx, 1)
      }
      order.push([k, v])
      const over = order.length > capacity
      snap({ ...view({ [order.length - 1]: 'add', ...(over ? { 0: 'conflict' } : {}) }), vars: [{ name: 'cache', value: `{${order.map(([kk]) => kk).join(',')}}` }], line: [34, 35, ...(over ? [36] : [])], speaker: 'K', mood: over ? 'surprised' : 'happy', say: `Hook the new node ${k}:${v} at the far right (most recent). ${over ? `There are now ${order.length}, over the capacity ${capacity}; the leftmost ${order[0][0]}:${order[0][1]} is the least recently used and must go.` : `There are now ${order.length}, within the capacity ${capacity}.`}` })
      if (over) {
        const [old] = order.shift()
        snap({ ...view(), vars: vars(), line: [37, 38, 39], speaker: 'K', say: `Unhook the first node after head (key = ${old}) and delete it from the hash table too.` })
      }
    }
  }
  snap({ ...view(), vars: vars(), line: [], speaker: 'K', mood: 'happy', say: `All operations done. Answer = ${JSON.stringify(results)}.` })
  return steps
}
