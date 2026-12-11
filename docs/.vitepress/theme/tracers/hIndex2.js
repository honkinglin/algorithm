// Leetcode 275 · H 指数 II
// 故事：论文排行榜。数组从小到大排好，站在 mid，从 mid 到最后一共 n − mid 篇；
// 如果 mid 这篇（这几篇里最少的）至少被引用 n − mid 次，h 至少是 n − mid，还想往左找更大的。
import { makeRecorder, only } from './_kit.js'
import { view, checkSorted } from './_bs.js'

export const code = `class Solution:
    def hIndex(self, citations: List[int]) -> int:
        n = len(citations)
        left, right = 0, n - 1
        while left <= right:
            mid = (left + right) // 2
            if citations[mid] >= n - mid:
                right = mid - 1
            else:
                left = mid + 1
        return n - left
`

export function trace({ citations = [] } = {}) {
  const cells = citations.map(String)
  if (!citations.length) return only(cells, '请输入至少一个数字（从小到大排好序）。')
  const bad = checkSorted(citations)
  if (bad) return only(cells, bad)
  const n = citations.length
  const { steps, snap } = makeRecorder(cells)
  let left = 0
  let right = n - 1
  const V = (mid = null) => [{ name: 'n', value: n }, { name: 'left', value: left }, { name: 'right', value: right }, ...(mid !== null ? [{ name: 'mid', value: mid }, { name: 'n - mid', value: n - mid }] : [])]
  const S = (o) => snap({ ...view(n, left, right, o.mid ?? null), vars: V(o.mid ?? null), ...o })

  S({ line: [3, 4], say: `准备：一共 n = ${n} 篇论文，从小到大排好。如果站在下标 mid，那么从 mid 到最后共有 n − mid 篇，引用数最少的是 mid 这一篇。` })
  while (left <= right) {
    const mid = Math.floor((left + right) / 2)
    const need = n - mid
    const v0 = view(n, left, right, mid)
    for (let j = mid + 1; j < n; j++) v0.marks[j] = v0.marks[j] ?? 'ext'
    v0.marks[mid] = 'probe'
    if (citations[mid] >= need) {
      S({
        line: [5, 6, 7, 8], mid, marks: v0.marks, speaker: 'R',
        say: `下标 ${mid}：从这里到最后共 ${need} 篇，最少的这篇被引用 ${citations[mid]} 次 ≥ ${need}，h 至少是 ${need}。再往左试试能不能更大：right = ${mid - 1}。`,
      })
      right = mid - 1
    } else {
      S({
        line: [5, 6, 7, 9, 10], mid, marks: v0.marks, speaker: 'L',
        say: `下标 ${mid}：从这里到最后共 ${need} 篇，但最少的这篇只被引用 ${citations[mid]} 次 < ${need}，凑不出 h = ${need}。往右走（篇数更少、要求更低）：left = ${mid + 1}。`,
      })
      left = mid + 1
    }
  }
  const marks = {}
  for (let j = left; j < n; j++) marks[j] = 'add'
  S({
    line: 11, marks, window: null, speaker: 'N', mood: 'happy',
    say: `区间空了，left = ${left}：从下标 ${left} 到最后共 ${n - left} 篇，每篇都 ≥ ${n - left} 次。答案 = ${n - left}。`,
  })
  return steps
}
