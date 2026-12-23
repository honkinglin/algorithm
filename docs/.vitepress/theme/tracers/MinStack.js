// Leetcode 155 · 最小栈
// 故事：叠盘子时，旁边再叠一摞小纸条，每张写着「到这一层为止最小的数」。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class MinStack:
    def __init__(self):
        self.stack = []
        self.mins = []

    def push(self, val: int) -> None:
        self.stack.append(val)
        if self.mins:
            val = min(val, self.mins[-1])
        self.mins.append(val)

    def pop(self) -> None:
        self.stack.pop()
        self.mins.pop()

    def top(self) -> int:
        return self.stack[-1]

    def getMin(self) -> int:
        return self.mins[-1]
`

const parse = (v) =>
  Array.isArray(v)
    ? v
    : String(v).split(/[,，]/).map((s) => s.trim()).filter(Boolean).map((s) => { const [m, a] = s.split(/\s+/); return m === 'push' ? [m, Number(a)] : [m] })

export function trace({ ops = [] } = {}) {
  const list = parse(ops)
  if (!list.length || list.length > 12) return only([], T('请输入 1 到 12 个操作，例如 push -2,push 0,getMin。', 'Enter 1 to 12 operations, for example push -2,push 0,getMin.'))
  if (list.some(([m, a]) => !['push', 'pop', 'top', 'getMin'].includes(m) || (m === 'push' && !Number.isFinite(a)))) return only([], T('操作只能是 push 数字、pop、top、getMin。', 'Operations are push <number>, pop, top and getMin.'))
  const { steps, snap } = makeRecorder([])
  const st = []
  const mins = []
  const out = []
  const table = (mark) => ({
    cols: false,
    rows: [
      { label: 'stack', cells: st.length ? [...st] : [''], marks: mark && st.length ? { [st.length - 1]: mark } : {} },
      { label: 'mins', cells: mins.length ? [...mins] : [''], marks: mark && mins.length ? { [mins.length - 1]: mark } : {} },
    ],
  })
  const S = (o) => snap({ cells: [], vars: [], ...o })
  S({ table: table(), line: [2, 3, 4], speaker: 'K', say: T('两摞东西一样高：stack 放数，mins 放「到这一层为止的最小值」。表格从左到右就是从栈底到栈顶。', 'Two piles of equal height: stack holds the numbers, mins holds the minimum up to each level. In the table, left to right is bottom to top.') })
  for (const [m, a] of list) {
    if (m !== 'push' && !st.length) return only([], T(`栈是空的，不能 ${m}。`, `The stack is empty, ${m} is not allowed.`))
    if (m === 'push') {
      const low = mins.length ? Math.min(a, mins[mins.length - 1]) : a
      const before = mins[mins.length - 1]
      st.push(a)
      mins.push(low)
      out.push(null)
      S({ table: table('add'), line: [6, 7, 8, 9, 10], speaker: 'K', say: before === undefined ? T(`push ${a}：第一层，最小值就是它。`, `push ${a}: the first level, so it is the minimum.`) : T(`push ${a}：和下面的最小值 ${before} 比，记下较小的 ${low}。`, `push ${a}: compare with the minimum below, ${before}, and note the smaller, ${low}.`) })
    } else if (m === 'pop') {
      const gone = st.pop()
      mins.pop()
      out.push(null)
      S({ table: table('probe'), line: [12, 13, 14], speaker: 'K', say: T(`pop：两摞各拿走最上面一张（拿走 ${gone}）。下面记的最小值还是对的。`, `pop: take the top off both piles (removing ${gone}). The minimum noted below is still correct.`) })
    } else {
      const v = m === 'top' ? st[st.length - 1] : mins[mins.length - 1]
      out.push(v)
      S({ table: table('probe'), line: m === 'top' ? [16, 17] : [19, 20], speaker: 'K', mood: 'happy', say: m === 'top' ? T(`top：看 stack 的栈顶，返回 ${v}。`, `top: look at the top of stack, return ${v}.`) : T(`getMin：直接看 mins 的栈顶，返回 ${v}，O(1)。`, `getMin: just look at the top of mins, return ${v}, in O(1).`) })
    }
  }
  S({ table: table(), line: 20, speaker: 'K', mood: 'happy', say: T(`操作做完了。没有返回值的操作在答案里用空值占位。答案 = ${JSON.stringify(out)}。`, `All operations done. Operations without a return value are shown as null. Answer = ${JSON.stringify(out)}.`) })
  return steps
}
