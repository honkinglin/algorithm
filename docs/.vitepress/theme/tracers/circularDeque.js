// Leetcode 641 · 设计循环双端队列
// 故事：两头都能上下车的环线：往前加就把起点往回挪一格。
import { makeRecorder, only } from './_kit.js'
import { parseOps } from './_ops.js'
import { finalSay } from './_design.js'
import { T } from './_lang.js'

export const code = `class MyCircularDeque:
    def __init__(self, k):
        self.a = [0] * k
        self.head = self.size = 0
    def insertFront(self, value):
        if self.isFull():
            return False
        self.head = (self.head - 1) % len(self.a)
        self.a[self.head] = value
        self.size += 1
        return True
    def insertLast(self, value):
        if self.isFull():
            return False
        self.a[(self.head + self.size) % len(self.a)] = value
        self.size += 1
        return True
    def deleteFront(self):
        if self.isEmpty():
            return False
        self.head = (self.head + 1) % len(self.a)
        self.size -= 1
        return True
    def deleteLast(self):
        if self.isEmpty():
            return False
        self.size -= 1
        return True
    def getFront(self):
        return -1 if self.isEmpty() else self.a[self.head]
    def getRear(self):
        return -1 if self.isEmpty() else self.a[(self.head + self.size - 1) % len(self.a)]
    def isEmpty(self):
        return self.size == 0
    def isFull(self):
        return self.size == len(self.a)
`

const NAMES = { a: 'insertFront', b: 'insertLast', x: 'deleteFront', y: 'deleteLast', f: 'getFront', r: 'getRear', m: 'isEmpty', u: 'isFull' }

export function trace({ k = 3, ops = [] } = {}) {
  const list = parseOps(ops, NAMES)
  const bad = list.some(([f, ...a]) => !f || a.length !== (f.startsWith('insert') ? 1 : 0))
  if (k < 1 || k > 8 || !list.length || list.length > 12 || bad) return only([], T('k 取 1 到 8；操作写成 a1;b2;x;y;f;r;m;u（头插、尾插、头删、尾删、队首、队尾、判空、判满），最多 12 个。', 'k is 1 to 8; write operations like a1;b2;x;y;f;r;m;u (insert front, insert last, delete front, delete last, front, rear, isEmpty, isFull), at most 12.'))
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
  S({ line: [3, 4], speaker: 'K', say: T(`${k} 个座位围成一圈。绿色是队里的数，角色指着队首 head。`, `${k} seats in a ring. Green cells are queued and the character marks head.`) })
  for (const [f, x] of list) {
    if (f === 'insertFront' || f === 'insertLast') {
      const front = f === 'insertFront'
      if (size === k) {
        got.push(false)
        S({ line: front ? [6, 7] : [13, 14], speaker: 'K', mood: 'surprised', say: T(`${f}(${x})：满了，返回 false。`, `${f}(${x}): full, return false.`) })
        continue
      }
      let at
      if (front) {
        head = (head - 1 + k) % k
        at = head
      } else at = (head + size) % k
      a[at] = x
      size++
      got.push(true)
      S({ line: front ? [8, 9, 10] : [15, 16], speaker: 'K', say: front ? T(`insertFront(${x})：head 往回退一格到 ${at}，放进去。`, `insertFront(${x}): step head back to ${at} and place it there.`) : T(`insertLast(${x})：放到队尾下一格 ${at}。`, `insertLast(${x}): place it just after the rear, at ${at}.`) })
    } else if (f === 'deleteFront' || f === 'deleteLast') {
      const front = f === 'deleteFront'
      if (!size) {
        got.push(false)
        S({ line: front ? [19, 20] : [25, 26], speaker: 'K', mood: 'surprised', say: T(`${f}()：空的，返回 false。`, `${f}(): empty, return false.`) })
        continue
      }
      if (front) head = (head + 1) % k
      size--
      got.push(true)
      S({ line: front ? [21, 22, 23] : [27, 28], speaker: 'K', say: front ? T(`deleteFront()：head 往后挪到 ${head}。`, `deleteFront(): advance head to ${head}.`) : T('deleteLast()：size 减一，队尾自然缩回来。', 'deleteLast(): shrink size and the rear pulls back.') })
    } else {
      const v = f === 'isEmpty' ? size === 0 : f === 'isFull' ? size === k : !size ? -1 : f === 'getFront' ? a[head] : a[(head + size - 1) % k]
      got.push(v)
      S({ line: f === 'getFront' ? [29, 30] : f === 'getRear' ? [31, 32] : f === 'isEmpty' ? [33, 34] : [35, 36], speaker: 'K', say: T(`${f}()：返回 ${v}。`, `${f}(): return ${v}.`) })
    }
  }
  S({ line: 36, speaker: 'K', mood: 'happy', say: finalSay(got) })
  return steps
}
