// Leetcode 225 · 用队列实现栈
// 故事：排队也能插队：新人排到队尾后，让前面所有人重新排到他后面，他就成了第一个。
import { makeRecorder, only } from './_kit.js'
import { parseOps } from './_ops.js'
import { finalSay } from './_design.js'
import { T } from './_lang.js'

export const code = `class MyStack:
    def __init__(self):
        self.q = deque()
    def push(self, x):
        self.q.append(x)
        for _ in range(len(self.q) - 1):
            self.q.append(self.q.popleft())
    def pop(self):
        return self.q.popleft()
    def top(self):
        return self.q[0]
    def empty(self):
        return not self.q
`

export function trace({ ops = [] } = {}) {
  const list = parseOps(ops, { p: 'push', o: 'pop', t: 'top', e: 'empty' })
  let size = 0
  const bad = list.some(([f, ...a]) => { if (f === 'push') { size++; return a.length !== 1 } if (f === 'pop' || f === 'top') { if (!size) return true; if (f === 'pop') size--; return false } return f !== 'empty' })
  if (!list.length || list.length > 10 || bad) return only([], T('操作写成 p1;p2;t;o;e（压入、弹出、看栈顶、判空），最多 10 个，空栈时不能 pop / top。', 'Write operations like p1;p2;t;o;e (push, pop, top, empty), at most 10, without pop or top on an empty stack.'))
  const { steps, snap } = makeRecorder([])
  const q = []
  const got = []
  const S = (marks, o) => snap({ cells: [], stack: { type: 'queue', items: [...q], marks }, ...o })
  S({}, { line: [2, 3], speaker: 'K', say: T('只有一个队列：只能从队尾进、队首出。要让最后进来的最先出。', 'Only one queue: enter at the back, leave from the front. Yet the newest must leave first.') })
  for (const [f, x] of list) {
    if (f === 'push') {
      got.push(null)
      q.push(x)
      S({ [q.length - 1]: 'probe' }, { line: 5, speaker: 'K', say: T(`push(${x})：先排到队尾。`, `push(${x}): join at the back.`) })
      const n = q.length - 1
      if (n) {
        for (let i = 0; i < n; i++) q.push(q.shift())
        S({ 0: 'add' }, { line: [6, 7], speaker: 'K', mood: 'happy', say: T(`前面的 ${n} 个人依次出队、重新排到队尾，${x} 就到了队首。`, `The ${n} ahead leave and rejoin at the back one by one, so ${x} is now at the front.`) })
      }
    } else if (f === 'pop') {
      const v = q.shift()
      got.push(v)
      S({}, { line: [8, 9], speaker: 'K', say: T(`pop()：队首就是最后进来的 ${v}，出队。`, `pop(): the front is the newest, ${v}; dequeue it.`) })
    } else if (f === 'top') {
      got.push(q[0])
      S({ 0: 'probe' }, { line: [10, 11], speaker: 'K', say: T(`top()：看一眼队首，是 ${q[0]}。`, `top(): peek at the front, ${q[0]}.`) })
    } else {
      got.push(!q.length)
      S({}, { line: [12, 13], speaker: 'K', say: q.length ? T('empty()：队里还有人，false。', 'empty(): someone is still queued, false.') : T('empty()：队是空的，true。', 'empty(): the queue is empty, true.') })
    }
  }
  S({}, { line: 13, speaker: 'K', mood: 'happy', say: finalSay(got) })
  return steps
}
