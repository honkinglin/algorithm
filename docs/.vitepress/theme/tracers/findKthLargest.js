// Leetcode 215 · 数组中的第 K 个最大元素
// 故事：只留一个「前 k 名」的小圈子（最小堆），堆顶是圈子里最弱的。新人比堆顶强，就把堆顶换掉。
import { makeRecorder, only } from './_kit.js'
import { Heap } from './_heap.js'

export const code = `import heapq
class Solution:
    def findKthLargest(self, nums: List[int], k: int) -> int:
        heap = []
        for x in nums:
            if len(heap) < k:
                heapq.heappush(heap, x)
            elif x > heap[0]:
                heapq.heapreplace(heap, x)
        return heap[0]
`

export function trace({ nums = [], k = 1 } = {}) {
  if (!nums.length) return only([], '请输入至少一个数。')
  if (nums.length > 9) return only([], '最多 9 个数。')
  if (!Number.isInteger(k) || k < 1 || k > nums.length) return only([], `k 要在 1 到 ${nums.length} 之间。`)
  const { steps, snap } = makeRecorder([])
  let line = [4]
  let ctx = ''
  let vars = []
  const h = Heap({ before: (x, y) => x < y, word: '小', emit: (say, marks) => snap({ ...h.view(marks), vars, line, speaker: 'K', say: ctx + say }) })
  snap({ ...h.view(), vars: [{ name: 'k', value: k }], line: [4], speaker: 'K', say: `找第 ${k} 大。办法：只留一个最多 ${k} 个人的「前 ${k} 名」小圈子，用最小堆装着，堆顶是圈子里最弱的那个。圈子满了以后，新来的只有比堆顶强，才有资格挤进来。` })
  for (const x of nums) {
    vars = [{ name: 'x', value: x }, { name: 'k', value: k }]
    ctx = `看到 ${x}：`
    if (h.a.length < k) {
      line = [6, 7]
      ctx += `圈子还没满（${h.a.length} < ${k}），直接放进堆。`
      h.push(x)
    } else if (x > h.peek()) {
      line = [8, 9]
      ctx += `圈子满了，${x} 比堆顶 ${h.peek()} 强。`
      h.replaceTop(x)
    } else {
      line = [8]
      snap({ ...h.view({ 0: 'warn' }), vars, line, speaker: 'K', mood: 'calm', say: `${ctx}圈子满了，${x} 不比堆顶 ${h.peek()} 强，没资格，跳过。` })
    }
  }
  snap({ ...h.view({ 0: 'add' }), vars: [], line: [10], speaker: 'K', mood: 'happy', say: `堆里留下的是最大的 ${k} 个数，堆顶是其中最小的，也就是第 ${k} 大。答案 = ${h.peek()}。` })
  return steps
}
