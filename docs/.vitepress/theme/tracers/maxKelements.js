// Leetcode 2530 · 执行 K 次操作后的最大分数
// 故事：每次都挑最大的数拿分，拿完它缩水成 ceil(x/3) 放回去。最大堆随时知道谁最大。
import { makeRecorder, only } from './_kit.js'
import { Heap } from './_heap.js'
import { T } from './_lang.js'

export const code = `import heapq, math
class Solution:
    def maxKelements(self, nums: List[int], k: int) -> int:
        max_heap = [-num for num in nums]
        heapq.heapify(max_heap)
        score = 0
        for _ in range(k):
            max_num = -heapq.heappop(max_heap)
            score += max_num
            heapq.heappush(max_heap, -math.ceil(max_num / 3))
        return score
`

export function trace({ nums = [], k = 1 } = {}) {
  if (!nums.length) return only([], T('请输入至少一个数。', 'Please enter at least one number.'))
  if (nums.some((x) => x < 1)) return only([], T('数要大于 0。', 'Numbers must be greater than 0.'))
  if (nums.length > 6) return only([], T('最多 6 个数。', 'At most 6 numbers.'))
  if (!Number.isInteger(k) || k < 1 || k > 6) return only([], T('k 要在 1 到 6 之间。', 'k must be between 1 and 6.'))
  const { steps, snap } = makeRecorder([])
  let line = [4, 5]
  let ctx = ''
  let vars = []
  const h = Heap({ before: (x, y) => x > y, word: '大', emit: (say, marks) => snap({ ...h.view(marks), vars, line, speaker: 'K', say: ctx + say }) })
  h.build(nums)
  snap({ ...h.view(), vars: [{ name: 'score', value: 0 }], line: [4, 5, 6], speaker: 'K', say: T(`分数从 0 开始，一共操作 ${k} 次。每次都选当前最大的数，所以把数建成最大堆（Python 里取负模拟，动画里直接画成最大堆）。`, `The score starts at 0 and we make ${k} operations. Each time we pick the current largest number, so build a max-heap (Python simulates it by negating; the animation draws a max-heap directly).`) })
  let score = 0
  for (let i = 1; i <= k; i++) {
    line = [8]
    ctx = T(`第 ${i} 次操作：`, `Operation ${i}: `)
    vars = [{ name: 'score', value: score }]
    const m = h.pop()
    score += m
    const nx = Math.ceil(m / 3)
    line = [9, 10]
    ctx = T(`第 ${i} 次（拿到 ${m}，分数 ${score}）：`, `Operation ${i} (took ${m}, score ${score}): `)
    vars = [{ name: 'score', value: score }]
    snap({ ...h.view(), vars, line: [9], speaker: 'K', mood: 'happy', say: T(`${ctx}分数加上 ${m}。它缩水成 ceil(${m} / 3) = ${nx}，放回堆里。`, `${ctx}Add ${m} to the score. It shrinks to ceil(${m} / 3) = ${nx} and goes back into the heap.`) })
    line = [10]
    h.push(nx)
  }
  snap({ ...h.view(), vars: [{ name: 'score', value: score }], line: [11], speaker: 'K', mood: 'happy', say: T(`${k} 次操作做完。答案 = ${score}。`, `All ${k} operations are done. Answer = ${score}.`) })
  return steps
}
