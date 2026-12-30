// Leetcode 350 · 两个数组的交集 II
// 故事：第一份名单发门票，一人几张记清楚；第二份名单的人凭票进场。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def intersect(self, nums1: List[int], nums2: List[int]) -> List[int]:
        left = Counter(nums1)
        res = []
        for v in nums2:
            if left[v] > 0:
                res.append(v)
                left[v] -= 1
        return res
`

export function trace({ nums1 = [], nums2 = [] } = {}) {
  const parse = (x) => (Array.isArray(x) ? x : String(x).split(',')).map(Number)
  const a = parse(nums1)
  const b = parse(nums2)
  if ([a, b].some((x) => !x.length || x.length > 10 || x.some((v) => !Number.isInteger(v)))) return only([], T('两个数组各填 1 到 10 个整数。', 'Enter 1 to 10 integers in each array.'))
  const { steps, snap } = makeRecorder(b)
  const left = new Map()
  for (const v of a) left.set(v, (left.get(v) || 0) + 1)
  const res = []
  const marks = {}
  const S = (o) => snap({ cells: b, marks: { ...marks }, vars: [{ name: 'left', kind: 'map', value: [...left].filter((e) => e[1]) }, { name: 'res', value: `[${res.join(',')}]` }], ...o })
  S({ line: [3, 4], speaker: 'K', say: T(`统计 nums1 = [${a.join(',')}] 里每个数有几个。`, `Count each value of nums1 = [${a.join(',')}].`) })
  b.forEach((v, i) => {
    const n = left.get(v) || 0
    if (n > 0) {
      left.set(v, n - 1)
      res.push(v)
      marks[i] = 'add'
      S({ line: [6, 7, 8], speaker: 'K', mood: 'happy', say: T(`${v} 还剩 ${n} 张票，收下并用掉一张。`, `${v} has ${n} ticket(s): take it and use one.`) })
    } else {
      marks[i] = 'drop'
      S({ line: 6, speaker: 'K', say: T(`${v} 没有票了，跳过。`, `No tickets left for ${v}: skip.`) })
    }
  })
  S({ line: 9, speaker: 'K', mood: 'happy', say: T(`检查完毕。答案 = [${res.join(',')}]。`, `All checked. Answer = [${res.join(',')}].`) })
  return steps
}
