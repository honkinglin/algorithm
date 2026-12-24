// Leetcode 2336 · 无限集中的最小数字
// 故事：无限长的号码本：只需记「从哪里开始还没撕」，加上几张被放回来的票。
import { makeRecorder, only } from './_kit.js'
import { parseOps } from './_ops.js'
import { finalSay } from './_design.js'
import { T } from './_lang.js'

export const code = `class SmallestInfiniteSet:
    def __init__(self):
        self.next = 1
        self.back = []
        self.seen = set()
    def popSmallest(self):
        if self.back:
            x = heapq.heappop(self.back)
            self.seen.remove(x)
            return x
        self.next += 1
        return self.next - 1
    def addBack(self, num):
        if num < self.next and num not in self.seen:
            heapq.heappush(self.back, num)
            self.seen.add(num)
`

export function trace({ ops = [] } = {}) {
  const list = parseOps(ops, { p: 'popSmallest', a: 'addBack' })
  const bad = list.some(([f, ...a]) => !f || a.length !== (f === 'addBack' ? 1 : 0) || (f === 'addBack' && a[0] < 1))
  if (!list.length || list.length > 12 || bad) return only([], T('操作写成 p;p;a1;p（取最小、放回），最多 12 个。', 'Write operations like p;p;a1;p (pop smallest, add back), at most 12.'))
  const { steps, snap } = makeRecorder([])
  let next = 1
  const back = []
  const got = []
  const S = (o) => snap({ cells: [], stack: { type: 'queue', items: [...back], label: T('放回来的', 'returned') }, vars: [{ name: 'next', value: next }], ...o })
  S({ line: [3, 4, 5], speaker: 'K', say: T('集合一开始是 1, 2, 3, …… 无穷无尽。用 next 表示「从 next 起都还在」，另外用小顶堆装放回来的数。', 'The set starts as 1, 2, 3 and so on forever. next means everything from next is present; a min-heap holds returned numbers.') })
  for (const [f, x] of list) {
    if (f === 'popSmallest') {
      if (back.length) {
        const v = back.shift()
        got.push(v)
        S({ line: [7, 8, 9, 10], speaker: 'K', mood: 'happy', say: T(`popSmallest()：放回来的里面最小的是 ${v}，先给它。`, `popSmallest(): the smallest returned number is ${v}; hand it out first.`) })
      } else {
        next++
        got.push(next - 1)
        S({ line: [11, 12], speaker: 'K', say: T(`popSmallest()：返回 ${next - 1}，next 变成 ${next}。`, `popSmallest(): return ${next - 1}, and next becomes ${next}.`) })
      }
    } else {
      got.push(null)
      const ok = x < next && !back.includes(x)
      if (ok) { back.push(x); back.sort((p, q) => p - q) }
      S({ line: ok ? [14, 15, 16] : 14, speaker: 'K', say: ok ? T(`addBack(${x})：${x} 之前被取走了，放回堆里。`, `addBack(${x}): ${x} had been taken, so return it to the heap.`) : T(`addBack(${x})：${x} 本来就在集合里，忽略。`, `addBack(${x}): ${x} is already in the set, ignore it.`) })
    }
  }
  S({ line: 16, speaker: 'K', mood: 'happy', say: finalSay(got) })
  return steps
}
