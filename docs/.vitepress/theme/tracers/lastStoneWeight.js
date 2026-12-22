// Leetcode 1046 · 最后一块石头的重量
// 故事：每次都要「拿出最重的两块」，最大堆专门干这个。
import { makeRecorder, only } from './_kit.js'
import { Heap } from './_heap.js'
import { T } from './_lang.js'

export const code = `import heapq
class Solution:
    def lastStoneWeight(self, stones: List[int]) -> int:
        stones = [-s for s in stones]
        heapq.heapify(stones)
        while len(stones) > 1:
            y = -heapq.heappop(stones)
            x = -heapq.heappop(stones)
            if x != y:
                heapq.heappush(stones, -(y - x))
        return -stones[0] if stones else 0
`

export function trace({ stones = [] } = {}) {
  if (!stones.length) return only([], T('请输入至少一块石头的重量。', 'Please enter the weight of at least one stone.'))
  if (stones.some((x) => x < 1)) return only([], T('石头重量要大于 0。', 'Stone weights must be greater than 0.'))
  if (stones.length > 6) return only([], T('最多 6 块石头。', 'At most 6 stones.'))
  const { steps, snap } = makeRecorder([])
  let line = [4, 5]
  let ctx = ''
  let vars = []
  const h = Heap({ before: (x, y) => x > y, word: '大', emit: (say, marks) => snap({ ...h.view(marks), vars, line, speaker: 'K', say: ctx + say }) })
  h.build(stones)
  snap({ ...h.view(), vars: [], line: [4, 5], speaker: 'K', say: T(`把所有石头 ${JSON.stringify(stones).replace(/,/g, ', ')} 建成最大堆，堆顶永远是最重的石头。（Python 的 heapq 只有最小堆，所以代码里把重量取负来模拟；动画里直接画成最大堆。）`, `Build all the stones ${JSON.stringify(stones).replace(/,/g, ', ')} into a max-heap; the top is always the heaviest stone. (Python's heapq only has a min-heap, so the code negates the weights; the animation draws a max-heap directly.)`) })
  let round = 0
  while (h.a.length > 1) {
    round++
    ctx = T(`第 ${round} 轮：`, `Round ${round}: `)
    vars = []
    line = [7]
    const y = h.pop()
    ctx = T(`第 ${round} 轮（最重 ${y}）：`, `Round ${round} (heaviest ${y}): `)
    line = [8]
    const x = h.pop()
    ctx = T(`第 ${round} 轮（${y} 和 ${x} 相撞）：`, `Round ${round} (${y} and ${x} collide): `)
    vars = [{ name: 'y', value: y }, { name: 'x', value: x }]
    if (x !== y) {
      line = [9, 10]
      h.push(y - x)
    } else {
      line = [9]
      snap({ ...h.view(), vars, line, speaker: 'K', mood: 'surprised', say: T(`${ctx}两块一样重，同归于尽，什么也不放回去。`, `${ctx}Both stones weigh the same and destroy each other, so nothing is put back.`) })
    }
  }
  const ans = h.a.length ? h.peek() : 0
  snap({ ...h.view(h.a.length ? { 0: 'add' } : {}), vars: [], line: [11], speaker: 'K', mood: 'happy', say: h.a.length ? T(`只剩一块，重 ${ans}。答案 = ${ans}。`, `One stone is left, weighing ${ans}. Answer = ${ans}.`) : T(`一块也不剩了。答案 = 0。`, `No stone is left. Answer = 0.`) })
  return steps
}
