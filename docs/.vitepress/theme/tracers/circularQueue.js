// Leetcode 622 · 设计循环队列
// 故事：旋转寿司台：座位首尾相连，只记「第一盘在哪」和「一共几盘」。
import { makeRecorder, only } from './_kit.js'
import { parseOps } from './_ops.js'
import { finalSay } from './_design.js'
import { T } from './_lang.js'

export const code = `class MyCircularQueue:
    def __init__(self, k):
        self.a = [0] * k
        self.head = self.size = 0
    def enQueue(self, value):
        if self.isFull():
            return False
        self.a[(self.head + self.size) % len(self.a)] = value
        self.size += 1
        return True
    def deQueue(self):
        if self.isEmpty():
            return False
        self.head = (self.head + 1) % len(self.a)
        self.size -= 1
        return True
    def Front(self):
        return -1 if self.isEmpty() else self.a[self.head]
    def Rear(self):
        return -1 if self.isEmpty() else self.a[(self.head + self.size - 1) % len(self.a)]
    def isEmpty(self):
        return self.size == 0
    def isFull(self):
        return self.size == len(self.a)
`

const NAMES = { e: 'enQueue', d: 'deQueue', f: 'Front', r: 'Rear', m: 'isEmpty', u: 'isFull' }

export function trace({ k = 3, ops = [] } = {}) {
  const list = parseOps(ops, NAMES)
  const bad = list.some(([f, ...a]) => !f || a.length !== (f === 'enQueue' ? 1 : 0))
  if (k < 1 || k > 8 || !list.length || list.length > 12 || bad) return only([], T('k 取 1 到 8；操作写成 e1;e2;d;f;r;m;u（入队、出队、队首、队尾、判空、判满），最多 12 个。', 'k is 1 to 8; write operations like e1;e2;d;f;r;m;u (enqueue, dequeue, front, rear, isEmpty, isFull), at most 12.'))
  const a = Array(k).fill(null)
  let head = 0
  let size = 0
  const got = []
  const steps = []
  const S = (o) => {
    const marks = {}
    for (let i = 0; i < size; i++) marks[(head + i) % k] = 'add'
    steps.push({ cells: a.map((v, i) => (marks[i] ? String(v) : '·')), marks, window: null, best: null, pointers: [{ name: 'K', index: head }], vars: [{ name: 'head', value: head }, { name: 'size', value: size }], ...o })
  }
  S({ line: [3, 4], speaker: 'K', say: T(`固定 ${k} 个座位。绿色是队里的数，角色指着队首 head。下标走到末尾就绕回 0。`, `${k} fixed seats. Green cells are queued and the character marks head. Indices wrap back to 0.`) })
  for (const [f, x] of list) {
    if (f === 'enQueue') {
      if (size === k) {
        got.push(false)
        S({ line: [6, 7], speaker: 'K', mood: 'surprised', say: T(`enQueue(${x})：满了，返回 false。`, `enQueue(${x}): full, return false.`) })
      } else {
        const at = (head + size) % k
        a[at] = x
        size++
        got.push(true)
        S({ line: [8, 9, 10], speaker: 'K', say: T(`enQueue(${x})：放到下标 (head + size) % ${k} = ${at}。`, `enQueue(${x}): place it at index (head + size) % ${k} = ${at}.`) })
      }
    } else if (f === 'deQueue') {
      if (!size) {
        got.push(false)
        S({ line: [12, 13], speaker: 'K', mood: 'surprised', say: T('deQueue()：空的，返回 false。', 'deQueue(): empty, return false.') })
      } else {
        head = (head + 1) % k
        size--
        got.push(true)
        S({ line: [14, 15, 16], speaker: 'K', say: T(`deQueue()：不用搬东西，head 往后挪到 ${head}。`, `deQueue(): nothing moves; head just advances to ${head}.`) })
      }
    } else if (f === 'Front' || f === 'Rear') {
      const v = !size ? -1 : f === 'Front' ? a[head] : a[(head + size - 1) % k]
      got.push(v)
      S({ line: f === 'Front' ? [17, 18] : [19, 20], speaker: 'K', say: T(`${f}()：返回 ${v}。`, `${f}(): return ${v}.`) })
    } else {
      const v = f === 'isEmpty' ? size === 0 : size === k
      got.push(v)
      S({ line: f === 'isEmpty' ? [21, 22] : [23, 24], speaker: 'K', say: T(`${f}()：${v}。`, `${f}(): ${v}.`) })
    }
  }
  S({ line: 24, speaker: 'K', mood: 'happy', say: finalSay(got) })
  return steps
}
