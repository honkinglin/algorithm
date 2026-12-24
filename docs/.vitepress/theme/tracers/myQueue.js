// Leetcode 232 · 用栈实现队列
// 故事：两个盘子堆：收盘子放左边；要取最早的，就把左边整堆倒扣到右边。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class MyQueue:
    def __init__(self):
        self.inbox = []
        self.outbox = []

    def push(self, x: int) -> None:
        self.inbox.append(x)

    def pop(self) -> int:
        self.peek()
        return self.outbox.pop()

    def peek(self) -> int:
        if not self.outbox:
            while self.inbox:
                self.outbox.append(self.inbox.pop())
        return self.outbox[-1]

    def empty(self) -> bool:
        return not self.inbox and not self.outbox
`

const parse = (v) =>
  Array.isArray(v)
    ? v
    : String(v ?? '').split(/[,，]/).map((s) => s.trim()).filter(Boolean).map((s) => { const [m, a] = s.split(/\s+/); return m === 'push' ? [m, a === undefined ? NaN : Number(a)] : [m] })

export function trace({ ops = [] } = {}) {
  const list = parse(ops)
  if (!list.length || list.length > 12) return only([], T('请输入 1 到 12 个操作，例如 push 1,push 2,pop。', 'Enter 1 to 12 operations, for example push 1,push 2,pop.'))
  if (list.some(([m, a]) => !['push', 'pop', 'peek', 'empty'].includes(m) || (m === 'push' && !Number.isFinite(a)))) return only([], T('操作只能是 push 数字、pop、peek、empty。', 'Operations are push <number>, pop, peek and empty.'))
  const { steps, snap } = makeRecorder([])
  const inbox = []
  const outbox = []
  const out = []
  const S = (im, om, o) => snap({
    cells: [],
    vars: [],
    table: {
      cols: false,
      rows: [
        { label: 'inbox', cells: inbox.length ? [...inbox] : ['-'], marks: im && inbox.length ? { [inbox.length - 1]: im } : {} },
        { label: 'outbox', cells: outbox.length ? [...outbox] : ['-'], marks: om && outbox.length ? { [outbox.length - 1]: om } : {} },
      ],
    },
    ...o,
  })
  S(null, null, { line: [3, 4], speaker: 'K', say: T('两个栈：inbox 只管收，outbox 只管出。表格里最右边是栈顶。', 'Two stacks: inbox only receives, outbox only serves. The rightmost cell is the top.') })
  for (const [m, a] of list) {
    if ((m === 'pop' || m === 'peek') && !inbox.length && !outbox.length) return only([], T('队列是空的，不能取。', 'The queue is empty.'))
    if (m === 'push') {
      inbox.push(a)
      out.push(null)
      S('add', null, { line: [6, 7], speaker: 'K', say: T(`push ${a}：直接压进 inbox。`, `push ${a}: just push it onto inbox.`) })
    } else if (m === 'empty') {
      const v = !inbox.length && !outbox.length
      out.push(v)
      S(null, null, { line: [19, 20], speaker: 'K', say: v ? T('empty：两个栈都空，返回 true。', 'empty: both stacks are empty, return true.') : T('empty：还有东西，返回 false。', 'empty: something is left, return false.') })
    } else {
      if (!outbox.length) {
        while (inbox.length) outbox.push(inbox.pop())
        S(null, 'probe', { line: [14, 15, 16], speaker: 'K', mood: 'surprised', say: T('outbox 空了，把 inbox 整个倒过来。最早进来的现在到了栈顶。', 'outbox is empty, so pour all of inbox into it. The oldest item is now on top.') })
      }
      const v = outbox[outbox.length - 1]
      out.push(v)
      if (m === 'pop') {
        S(null, 'warn', { line: [9, 10, 11], speaker: 'K', say: T(`pop：拿走 outbox 栈顶的 ${v}。`, `pop: remove ${v} from the top of outbox.`) })
        outbox.pop()
      } else S(null, 'warn', { line: [13, 17], speaker: 'K', say: T(`peek：看一眼 outbox 栈顶，是 ${v}。`, `peek: look at the top of outbox, ${v}.`) })
    }
  }
  S(null, null, { line: 20, speaker: 'K', mood: 'happy', say: T(`操作做完了。没有返回值的操作用空值占位。答案 = ${JSON.stringify(out)}。`, `All operations done. Operations without a return value are shown as null. Answer = ${JSON.stringify(out)}.`) })
  return steps
}
