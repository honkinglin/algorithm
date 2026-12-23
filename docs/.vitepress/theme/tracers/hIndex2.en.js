// (English narration)
import { makeRecorder, only } from './_kit.js'
import { view } from './_bs.js'
const checkSorted = (nums, max = 12) => (nums.length > max ? `At most ${max} numbers.` : nums.some((v, i) => i && v < nums[i - 1]) ? 'The array must be sorted in ascending order (binary search needs it).' : null)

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
  if (!citations.length) return only(cells, 'Enter at least one number (sorted ascending).')
  const bad = checkSorted(citations)
  if (bad) return only(cells, bad)
  const n = citations.length
  const { steps, snap } = makeRecorder(cells)
  let left = 0
  let right = n - 1
  const V = (mid = null) => [{ name: 'n', value: n }, { name: 'left', value: left }, { name: 'right', value: right }, ...(mid !== null ? [{ name: 'mid', value: mid }, { name: 'n - mid', value: n - mid }] : [])]
  const S = (o) => snap({ ...view(n, left, right, o.mid ?? null), vars: V(o.mid ?? null), ...o })

  S({ line: [3, 4], say: `Setup: n = ${n} papers, sorted ascending. Standing at index mid, there are n − mid papers from mid to the end, and the one at mid has the fewest citations.` })
  while (left <= right) {
    const mid = Math.floor((left + right) / 2)
    const need = n - mid
    const v0 = view(n, left, right, mid)
    for (let j = mid + 1; j < n; j++) v0.marks[j] = v0.marks[j] ?? 'ext'
    v0.marks[mid] = 'probe'
    if (citations[mid] >= need) {
      S({
        line: [5, 6, 7, 8], mid, marks: v0.marks, speaker: 'R',
        say: `Index ${mid}: ${need} paper(s) from here to the end, and the fewest cited has ${citations[mid]} ≥ ${need}, so h is at least ${need}. Try further left for more: right = ${mid - 1}.`,
      })
      right = mid - 1
    } else {
      S({
        line: [5, 6, 7, 9, 10], mid, marks: v0.marks, speaker: 'L',
        say: `Index ${mid}: ${need} paper(s) from here to the end, but the fewest cited has only ${citations[mid]} < ${need}, so h = ${need} is impossible. Go right (fewer papers, lower bar): left = ${mid + 1}.`,
      })
      left = mid + 1
    }
  }
  const marks = {}
  for (let j = left; j < n; j++) marks[j] = 'add'
  S({
    line: 11, marks, window: null, speaker: 'N', mood: 'happy',
    say: `The range is empty, left = ${left}: ${n - left} paper(s) from index ${left} to the end, each with ≥ ${n - left} citations. Answer = ${n - left}.`,
  })
  return steps
}
