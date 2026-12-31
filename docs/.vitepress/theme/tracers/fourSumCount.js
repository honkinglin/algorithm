// Leetcode 454 · 四数相加 II
// 故事：前两组先配对记账，后两组拿着相反数来对账。
import { makeRecorder, only } from './_kit.js'
import { toGrid } from './_cells.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def fourSumCount(self, nums1: List[int], nums2: List[int], nums3: List[int], nums4: List[int]) -> int:
        count = Counter(a + b for a in nums1 for b in nums2)
        res = 0
        for c in nums3:
            for d in nums4:
                res += count[-(c + d)]
        return res
`

export function trace({ nums1 = '', nums2 = '', nums3 = '', nums4 = '' } = {}) {
  const read = (v) => (Array.isArray(v) ? v : String(v).match(/-?\d+/g) || []).map(Number)
  const [a, b, c, d] = [nums1, nums2, nums3, nums4].map(read)
  const n = a.length
  if (!n || n > 3 || [b, c, d].some((x) => x.length !== n)) return only([], T('四个数组长度要相同，1 到 3 个数。', 'All four arrays need the same length, 1 to 3 numbers.'))
  const { steps, snap } = makeRecorder([])
  const count = new Map()
  let res = 0
  const S = (now, o) => {
    const keys = [...count.keys()]
    snap({ cells: [], table: { cols: keys.length ? keys : ['-'], rows: [{ label: T('次数', 'times'), cells: keys.length ? keys.map((k) => String(count.get(k))) : [' '], marks: keys.includes(now) ? { [keys.indexOf(now)]: 'probe' } : {} }] }, vars: [{ name: 'res', value: res }], ...o })
  }
  S(null, { line: 3, speaker: 'K', say: T('先把前两组两两相加，记下每个和出现几次。', 'First add every pair from the first two arrays and tally the sums.') })
  for (const x of a) for (const y of b) {
    count.set(x + y, (count.get(x + y) || 0) + 1)
    S(x + y, { line: 3, speaker: 'K', say: T(`(${x}) + (${y}) = ${x + y}，记一笔。`, `(${x}) + (${y}) = ${x + y}: tally it.`) })
  }
  for (const x of c) for (const y of d) {
    const need = 0 - (x + y)
    const hit = count.get(need) || 0
    res += hit
    S(need, { line: [5, 6, 7], speaker: 'K', mood: hit ? 'happy' : 'calm', say: T(`(${x}) + (${y}) 需要 ${need}，账上有 ${hit} 个。`, `(${x}) + (${y}) needs ${need}: ${hit} in the tally.`) })
  }
  S(null, { line: 8, speaker: 'K', mood: 'happy', say: T(`对完账。答案 = ${res}。`, `All matched up. Answer = ${res}.`) })
  return steps
}
