// Leetcode 1670 · 设计前中后队列
// 故事：把队伍分成前后两半，保证后半不比前半少、最多多一个，中间就永远在两半的交界处。
import { makeRecorder, only } from './_kit.js'
import { parseOps } from './_ops.js'
import { finalSay } from './_design.js'
import { T } from './_lang.js'

export const code = `class FrontMiddleBackQueue:
    def __init__(self):
        self.a, self.b = deque(), deque()
    def fix(self):
        if len(self.a) > len(self.b):
            self.b.appendleft(self.a.pop())
        elif len(self.b) > len(self.a) + 1:
            self.a.append(self.b.popleft())
    def pushFront(self, val):
        self.a.appendleft(val)
        self.fix()
    def pushMiddle(self, val):
        if len(self.a) < len(self.b):
            self.a.append(val)
        else:
            self.b.appendleft(val)
    def pushBack(self, val):
        self.b.append(val)
        self.fix()
    def popFront(self):
        if not self.b:
            return -1
        val = self.a.popleft() if self.a else self.b.popleft()
        self.fix()
        return val
    def popMiddle(self):
        if not self.b:
            return -1
        val = self.a.pop() if len(self.a) == len(self.b) else self.b.popleft()
        self.fix()
        return val
    def popBack(self):
        if not self.b:
            return -1
        val = self.b.pop()
        self.fix()
        return val
`

const NAMES = { f: 'pushFront', m: 'pushMiddle', b: 'pushBack', x: 'popFront', y: 'popMiddle', z: 'popBack' }
const LINES = { pushFront: [10, 11], pushMiddle: [13, 14, 15, 16], pushBack: [18, 19], popFront: [21, 22, 23, 24, 25], popMiddle: [27, 28, 29, 30, 31], popBack: [33, 34, 35, 36, 37] }

export function trace({ ops = [] } = {}) {
  const list = parseOps(ops, NAMES)
  const bad = list.some(([f, ...a]) => !f || a.length !== (f.startsWith('push') ? 1 : 0))
  if (!list.length || list.length > 10 || bad) return only([], T('操作写成 f1;m2;b3;x;y;z（前插、中插、后插、前删、中删、后删），最多 10 个。', 'Write operations like f1;m2;b3;x;y;z (push front, middle, back, pop front, middle, back), at most 10.'))
  const { steps, snap } = makeRecorder([])
  const a = []
  const b = []
  const got = []
  const fix = () => { if (a.length > b.length) b.unshift(a.pop()); else if (b.length > a.length + 1) a.push(b.shift()) }
  const S = (o) => snap({ cells: [], table: { cols: Array.from({ length: Math.max(1, a.length, b.length) }, (_, i) => i), rows: [['a', a], ['b', b]].map(([label, q]) => ({ label, cells: Array.from({ length: Math.max(1, a.length, b.length) }, (_, i) => (q[i] === undefined ? '-' : String(q[i]))), marks: {} })) }, ...o })
  S({ line: [2, 3], speaker: 'K', say: T('a 是前半段，b 是后半段。规定：b 的长度等于 a，或者比 a 多一个。', 'a is the front half and b the back half. Rule: b is as long as a, or one longer.') })
  for (const [f, x] of list) {
    let note
    if (f === 'pushFront') { a.unshift(x); fix(); got.push(null) } else if (f === 'pushBack') { b.push(x); fix(); got.push(null) } else if (f === 'pushMiddle') { if (a.length < b.length) a.push(x); else b.unshift(x); got.push(null) } else if (!b.length) {
      got.push(-1)
      note = true
    } else {
      let v
      if (f === 'popFront') v = a.length ? a.shift() : b.shift()
      else if (f === 'popMiddle') v = a.length === b.length ? a.pop() : b.shift()
      else v = b.pop()
      fix()
      got.push(v)
    }
    const res = got[got.length - 1]
    S({ line: LINES[f], speaker: 'K', mood: note ? 'surprised' : 'calm', say: note ? T(`${f}()：队列是空的，返回 -1。`, `${f}(): the queue is empty, return -1.`) : f.startsWith('push') ? T(`${f}(${x})：放到对应位置，需要时在两半之间挪一个，保持平衡。`, `${f}(${x}): put it in place and, if needed, shift one across to keep the halves balanced.`) : T(`${f}()：取出 ${res}，再调整两半。`, `${f}(): remove ${res}, then rebalance.`) })
  }
  S({ line: 37, speaker: 'K', mood: 'happy', say: finalSay(got) })
  return steps
}
