// Leetcode 1381 · 设计一个支持增量操作的栈
// 故事：记账不忙着发钱：要给底下 k 个加钱时，只在第 k 个人身上贴个条子，出栈时再往下传。
import { makeRecorder, only } from './_kit.js'
import { parseOps } from './_ops.js'
import { T } from './_lang.js'

export const code = `class CustomStack:
    def __init__(self, maxSize):
        self.max = maxSize
        self.stack = []
        self.add = []
    def push(self, x):
        if len(self.stack) < self.max:
            self.stack.append(x)
            self.add.append(0)
    def pop(self):
        if not self.stack:
            return -1
        inc = self.add.pop()
        if self.add:
            self.add[-1] += inc
        return self.stack.pop() + inc
    def increment(self, k, val):
        i = min(k, len(self.stack)) - 1
        if i >= 0:
            self.add[i] += val
`

export function trace({ maxSize = 3, ops = [] } = {}) {
  const list = parseOps(ops, { p: 'push', o: 'pop', i: 'increment' })
  const bad = list.some(([f, ...a]) => !f || a.length !== (f === 'pop' ? 0 : f === 'push' ? 1 : 2) || (f === 'increment' && a[0] < 1))
  if (maxSize < 1 || maxSize > 6 || !list.length || list.length > 12 || bad) return only([], T('maxSize 取 1 到 6；操作写成 p1;p2;i2,100;o（压入、给底部 k 个加值、弹出），最多 12 个。', 'maxSize is 1 to 6; write operations like p1;p2;i2,100;o (push, add to the bottom k, pop), at most 12.'))
  const { steps, snap } = makeRecorder([])
  const st = []
  const add = []
  const got = []
  const S = (hot, o) => snap({
    cells: [],
    stack: { items: st.map((x, i) => (add[i] ? `${x}(+${add[i]})` : String(x))), marks: hot === null ? {} : { [hot]: 'probe' } },
    vars: [{ name: 'add', value: JSON.stringify(add) }],
    ...o,
  })
  S(null, { line: [3, 4, 5], speaker: 'K', say: T(`栈最多放 ${maxSize} 个。add[i] 是欠着的增量：从第 i 个往下的元素都要加上它。`, `The stack holds at most ${maxSize}. add[i] is a pending increment owed to element i and everything below.`) })
  for (const [f, a, b] of list) {
    if (f === 'push') {
      got.push(null)
      if (st.length < maxSize) {
        st.push(a)
        add.push(0)
        S(st.length - 1, { line: [7, 8, 9], speaker: 'K', say: T(`push(${a})。`, `push(${a}).`) })
      } else S(null, { line: 7, speaker: 'K', mood: 'surprised', say: T(`push(${a})：栈满了，丢掉。`, `push(${a}): the stack is full, ignore it.`) })
    } else if (f === 'increment') {
      got.push(null)
      const i = Math.min(a, st.length) - 1
      if (i >= 0) add[i] += b
      S(i >= 0 ? i : null, { line: [18, 19, 20], speaker: 'K', say: i >= 0 ? T(`increment(${a}, ${b})：只在下标 ${i} 记一笔 +${b}，不用逐个改。`, `increment(${a}, ${b}): note +${b} at index ${i} only, without touching the rest.`) : T('栈是空的，什么都不做。', 'The stack is empty, so nothing happens.') })
    } else if (!st.length) {
      got.push(-1)
      S(null, { line: [11, 12], speaker: 'K', mood: 'surprised', say: T('pop()：空栈，返回 -1。', 'pop(): the stack is empty, return -1.') })
    } else {
      const inc = add.pop()
      if (add.length) add[add.length - 1] += inc
      const x = st.pop()
      got.push(x + inc)
      S(st.length ? st.length - 1 : null, { line: [13, 14, 15, 16], speaker: 'K', mood: 'happy', say: T(`pop()：返回 ${x} + ${inc} = ${x + inc}。${inc && st.length ? `条子 +${inc} 传给下面的元素。` : ''}`, `pop(): return ${x} + ${inc} = ${x + inc}.${inc && st.length ? ` Pass the +${inc} note to the element below.` : ''}`) })
    }
  }
  const out = JSON.stringify(got)
  S(null, { line: 16, speaker: 'K', mood: 'happy', say: T(`操作做完了，按顺序列出返回值（没有返回值的操作留空位）。答案 = ${out}。`, `All operations are done; here are the return values in order (a blank when there is none). Answer = ${out}.`) })
  return steps
}
