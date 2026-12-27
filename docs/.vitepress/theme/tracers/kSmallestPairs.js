// Leetcode 373 · 查找和最小的 K 对数字
// 故事：乘法表样子的和表，每行只派最左边还没领走的那一格当代表。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def kSmallestPairs(self, nums1: List[int], nums2: List[int], k: int) -> List[List[int]]:
        heap = [(nums1[i] + nums2[0], i, 0) for i in range(min(k, len(nums1)))]
        heapq.heapify(heap)
        res = []
        while heap and len(res) < k:
            _, i, j = heapq.heappop(heap)
            res.append([nums1[i], nums2[j]])
            if j + 1 < len(nums2):
                heapq.heappush(heap, (nums1[i] + nums2[j + 1], i, j + 1))
        return res
`

export function trace({ nums1 = [], nums2 = [], k = 1 } = {}) {
  const A = [...nums1]
  const B = [...nums2]
  const sorted = (a) => a.every((v, i) => !i || a[i - 1] <= v)
  if (!A.length || !B.length || A.length > 5 || B.length > 5 || !sorted(A) || !sorted(B) || k < 1 || k > 10) return only([], T('两个数组各 1 到 5 个数、从小到大排好，k 在 1 到 10 之间。', 'Give two ascending arrays of 1 to 5 numbers and k from 1 to 10.'))
  const { steps, snap } = makeRecorder([])
  const heap = A.slice(0, k).map((_, i) => [i, 0])
  const sum = ([i, j]) => A[i] + B[j]
  const taken = new Set()
  const res = []
  const S = (o) => snap({ cells: [], table: { cols: B, rows: A.map((a, i) => ({ label: String(a), cells: B.map((b) => String(a + b)), marks: Object.fromEntries(B.map((_, j) => [j, taken.has(i + ',' + j) ? 'add' : heap.some(([x, y]) => x === i && y === j) ? 'warn' : null]).filter((e) => e[1])) })) }, vars: [{ name: 'res', value: res.map((p) => '(' + p.join(',') + ')').join(' ') || '-' }], ...o })
  S({ line: [3, 4], speaker: 'K', say: T('表里是两数之和，行、列都递增。每行最左边的格子先进堆（黄色）。', 'The table holds pair sums, rising along rows and columns. The leftmost cell of each row enters the heap (yellow).') })
  while (heap.length && res.length < k) {
    heap.sort((x, y) => sum(x) - sum(y) || x[0] - y[0] || x[1] - y[1])
    const [i, j] = heap.shift()
    taken.add(i + ',' + j)
    res.push([A[i], B[j]])
    const more = j + 1 < B.length
    if (more) heap.push([i, j + 1])
    S({ line: more ? [7, 8, 9, 10] : [7, 8], speaker: 'K', say: T(`堆里最小的和是 ${A[i] + B[j]}，取走 (${A[i]},${B[j]})${more ? '，同一行右边那格补进堆。' : '，这一行领完了。'}`, `The smallest sum in the heap is ${A[i] + B[j]}: take (${A[i]},${B[j]})${more ? ' and push the cell to its right.' : '; this row is used up.'}`) })
  }
  S({ line: 11, speaker: 'K', mood: 'happy', say: T(`取够了。答案 = ${JSON.stringify(res)}。`, `We have enough. Answer = ${JSON.stringify(res)}.`) })
  return steps
}
