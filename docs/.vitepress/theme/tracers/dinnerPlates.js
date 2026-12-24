// Leetcode 1172 · 餐盘栈
// 故事：一排盘子堆：放盘子找最左边还有空位的堆，拿盘子从最右边非空的堆拿。
import { makeRecorder, only } from './_kit.js'
import { parseOps } from './_ops.js'
import { T } from './_lang.js'

export const code = `class DinnerPlates:
    def __init__(self, capacity):
        self.cap = capacity
        self.stacks = []
        self.free = []
    def push(self, val):
        while self.free and (self.free[0] >= len(self.stacks) or len(self.stacks[self.free[0]]) == self.cap):
            heapq.heappop(self.free)
        if not self.free:
            heapq.heappush(self.free, len(self.stacks))
            self.stacks.append([])
        self.stacks[self.free[0]].append(val)
    def pop(self):
        while self.stacks and not self.stacks[-1]:
            self.stacks.pop()
        if not self.stacks:
            return -1
        return self.popAtStack(len(self.stacks) - 1)
    def popAtStack(self, index):
        if index >= len(self.stacks) or not self.stacks[index]:
            return -1
        heapq.heappush(self.free, index)
        return self.stacks[index].pop()
`

export function trace({ capacity = 2, ops = [] } = {}) {
  const list = parseOps(ops, { p: 'push', o: 'pop', a: 'popAtStack' })
  const bad = list.some(([f, ...a]) => !f || a.length !== (f === 'pop' ? 0 : 1) || (f === 'popAtStack' && a[0] < 0))
  if (capacity < 1 || capacity > 3 || !list.length || list.length > 12 || bad) return only([], T('capacity 取 1 到 3；操作写成 p1;p2;o;a0（压入、弹出、从第几堆弹出），最多 12 个。', 'capacity is 1 to 3; write operations like p1;p2;o;a0 (push, pop, pop at stack), at most 12.'))
  const { steps, snap } = makeRecorder([])
  const stacks = []
  const got = []
  const S = (hot, o) => {
    const n = Math.max(1, stacks.length)
    const cols = Array.from({ length: n }, (_, k) => k)
    snap({
      cells: [],
      table: { cols, rows: Array.from({ length: capacity }, (_, k) => capacity - 1 - k).map((h) => ({ label: T(`层${h}`, `level ${h}`), cells: cols.map((x) => (stacks[x]?.[h] === undefined ? '-' : String(stacks[x][h]))), marks: hot !== null && hot < n ? { [hot]: 'probe' } : {} })) },
      ...o,
    })
  }
  const popAt = (index) => (index >= stacks.length || !stacks[index].length ? -1 : stacks[index].pop())
  S(null, { line: [3, 4, 5], speaker: 'K', say: T(`每一列是一摞盘子，每摞最多 ${capacity} 个，列号就是堆的编号。`, `Each column is one stack holding at most ${capacity} plates; the column number is the stack index.`) })
  for (const [f, v] of list) {
    if (f === 'push') {
      let at = stacks.findIndex((s) => s.length < capacity)
      if (at < 0) { at = stacks.length; stacks.push([]) }
      stacks[at].push(v)
      got.push(null)
      S(at, { line: [7, 8, 9, 10, 11, 12], speaker: 'K', say: T(`push(${v})：最左边有空位的是第 ${at} 堆，放上去。`, `push(${v}): the leftmost stack with room is number ${at}.`) })
    } else if (f === 'pop') {
      while (stacks.length && !stacks[stacks.length - 1].length) stacks.pop()
      const at = stacks.length - 1
      const x = at < 0 ? -1 : popAt(at)
      got.push(x)
      S(at < 0 ? null : at, { line: [14, 15, 16, 17, 18], speaker: 'K', say: at < 0 ? T('pop()：一个盘子都没有，返回 -1。', 'pop(): there are no plates, return -1.') : T(`pop()：最右边非空的是第 ${at} 堆，拿走 ${x}。`, `pop(): the rightmost non-empty stack is number ${at}; take ${x}.`) })
    } else {
      const x = popAt(v)
      got.push(x)
      S(v, { line: [19, 20, 21, 22, 23], speaker: 'K', say: x === -1 ? T(`popAtStack(${v})：这一堆是空的，返回 -1。`, `popAtStack(${v}): that stack is empty, return -1.`) : T(`popAtStack(${v})：从第 ${v} 堆拿走 ${x}，这里就多了一个空位。`, `popAtStack(${v}): take ${x} from stack ${v}, which now has room.`) })
    }
  }
  const out = JSON.stringify(got)
  S(null, { line: 23, speaker: 'K', mood: 'happy', say: T(`操作做完了，按顺序列出返回值（没有返回值的操作留空位）。答案 = ${out}。`, `All operations are done; here are the return values in order (a blank when there is none). Answer = ${out}.`) })
  return steps
}
