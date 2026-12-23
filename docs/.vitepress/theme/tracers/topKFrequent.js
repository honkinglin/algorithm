// Leetcode 347 · 前 K 个高频元素
// 故事：只有 k 个座位的光荣榜，门口站着榜上次数最少的那位。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'
import { Heap } from './_heap.js'

export const code = `class Solution:
    def topKFrequent(self, nums: List[int], k: int) -> List[int]:
        count = Counter(nums)
        heap = []
        for num, c in count.items():
            heapq.heappush(heap, (c, num))
            if len(heap) > k:
                heapq.heappop(heap)
        return [num for c, num in heap]
`

export function trace({ nums = [], k = 0 } = {}) {
  if (!nums.length || nums.length > 12) return only([], T('请输入 1 到 12 个数字。', 'Enter 1 to 12 numbers.'))
  const count = new Map()
  for (const x of nums) count.set(x, (count.get(x) || 0) + 1)
  if (k < 1 || k > count.size) return only([], T(`k 要在 1 到不同数字的个数 ${count.size} 之间。`, `k must be between 1 and the number of distinct values ${count.size}.`))
  const { steps, snap } = makeRecorder([])
  const vars = () => [{ name: 'k', value: k }, { name: 'count', value: [...count].map(([v, c]) => `${v}×${c}`).join(' ') }]
  let line = [6]
  const h = Heap({ before: (x, y) => x.c < y.c || (x.c === y.c && x.v < y.v), show: (x) => `${x.v}×${x.c}`, emit: (say, marks) => snap({ ...h.view(marks), vars: vars(), line, speaker: 'K', say }) })
  snap({ ...h.view(), vars: vars(), line: [3, 4], speaker: 'K', say: T(`先数每个数出现几次。再用一个最多 ${k} 个人的最小堆，按次数排，堆顶是榜上次数最少的。格子里写的是「数字×次数」。`, `First count each value. Then keep a min-heap of at most ${k}, ordered by count, so the top is the weakest on the board. Each cell reads value×count.`) })
  for (const [v, c] of count) {
    line = [5, 6]
    snap({ ...h.view(), vars: vars(), line, speaker: 'K', say: T(`${v} 出现了 ${c} 次，进堆。`, `${v} appears ${c} time${c > 1 ? 's' : ''}; push it.`) })
    h.push({ v, c })
    if (h.a.length > k) {
      line = [7, 8]
      snap({ ...h.view({ 0: 'conflict' }), vars: vars(), line, speaker: 'K', mood: 'surprised', say: T(`超过 ${k} 个了，淘汰堆顶的 ${h.peek().v}（${h.peek().c} 次）。`, `More than ${k} now: drop the top, ${h.peek().v} (count ${h.peek().c}).`) })
      h.pop()
    }
  }
  const out = h.a.map((x) => x.v)
  snap({ ...h.view(Object.fromEntries(out.map((_, i) => [i, 'add']))), vars: vars(), line: 9, speaker: 'K', mood: 'happy', say: T(`榜上的就是出现最多的 ${k} 个。答案 = ${JSON.stringify(out)}。`, `Those on the board are the ${k} most frequent. Answer = ${JSON.stringify(out)}.`) })
  return steps
}
