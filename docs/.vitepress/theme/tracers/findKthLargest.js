// Leetcode 215 · 数组中的第 K 个最大元素
// 故事：只留一个「前 k 名」的小圈子（最小堆），堆顶是圈子里最弱的。新人比堆顶强，就把堆顶换掉。
import { makeRecorder, only } from './_kit.js'
import { Heap } from './_heap.js'
import { T } from './_lang.js'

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

const ord = (k) => (k % 100 >= 11 && k % 100 <= 13 ? 'th' : ['th', 'st', 'nd', 'rd'][k % 10] || 'th')

export function trace({ nums = [], k = 1 } = {}) {
  if (!nums.length) return only([], T('请输入至少一个数。', 'Please enter at least one number.'))
  if (nums.length > 9) return only([], T('最多 9 个数。', 'At most 9 numbers.'))
  if (!Number.isInteger(k) || k < 1 || k > nums.length) return only([], T(`k 要在 1 到 ${nums.length} 之间。`, `k must be between 1 and ${nums.length}.`))
  const { steps, snap } = makeRecorder([])
  let line = [4]
  let ctx = ''
  let vars = []
  const h = Heap({ before: (x, y) => x < y, word: '小', emit: (say, marks) => snap({ ...h.view(marks), vars, line, speaker: 'K', say: ctx + say }) })
  snap({ ...h.view(), vars: [{ name: 'k', value: k }], line: [4], speaker: 'K', say: T(`找第 ${k} 大。办法：只留一个最多 ${k} 个人的「前 ${k} 名」小圈子，用最小堆装着，堆顶是圈子里最弱的那个。圈子满了以后，新来的只有比堆顶强，才有资格挤进来。`, `Find the ${k}${ord(k)} largest. Plan: keep a small "top ${k}" circle of at most ${k} members in a min-heap; the top is the weakest member. Once the circle is full, a newcomer can only squeeze in by beating the top.`) })
  for (const x of nums) {
    vars = [{ name: 'x', value: x }, { name: 'k', value: k }]
    ctx = T(`看到 ${x}：`, `See ${x}: `)
    if (h.a.length < k) {
      line = [6, 7]
      ctx += T(`圈子还没满（${h.a.length} < ${k}），直接放进堆。`, `The circle is not full yet (${h.a.length} < ${k}), so put it into the heap.`)
      h.push(x)
    } else if (x > h.peek()) {
      line = [8, 9]
      ctx += T(`圈子满了，${x} 比堆顶 ${h.peek()} 强。`, `The circle is full, and ${x} beats the top ${h.peek()}. `)
      h.replaceTop(x)
    } else {
      line = [8]
      snap({ ...h.view({ 0: 'warn' }), vars, line, speaker: 'K', mood: 'calm', say: T(`${ctx}圈子满了，${x} 不比堆顶 ${h.peek()} 强，没资格，跳过。`, `${ctx}The circle is full and ${x} does not beat the top ${h.peek()}, so it does not qualify. Skip it.`) })
    }
  }
  snap({ ...h.view({ 0: 'add' }), vars: [], line: [10], speaker: 'K', mood: 'happy', say: T(`堆里留下的是最大的 ${k} 个数，堆顶是其中最小的，也就是第 ${k} 大。答案 = ${h.peek()}。`, `The heap holds the ${k} largest numbers, and its top is the smallest of them, which is the ${k}${ord(k)} largest. Answer = ${h.peek()}.`) })
  return steps
}
