// Leetcode 349 · 两个数组的交集
// 故事：拿着第一份名单当门禁，第二份名单的人对得上就放进来，并划掉名字。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def intersection(self, nums1: List[int], nums2: List[int]) -> List[int]:
        seen = set(nums1)
        res = []
        for v in nums2:
            if v in seen:
                res.append(v)
                seen.remove(v)
        return res
`

export function trace({ nums1 = [], nums2 = [] } = {}) {
  const parse = (x) => (Array.isArray(x) ? x : String(x).split(',')).map(Number)
  const a = parse(nums1)
  const b = parse(nums2)
  if ([a, b].some((x) => !x.length || x.length > 10 || x.some((v) => !Number.isInteger(v)))) return only([], T('两个数组各填 1 到 10 个整数。', 'Enter 1 to 10 integers in each array.'))
  const { steps, snap } = makeRecorder(b)
  const seen = new Set(a)
  const res = []
  const marks = {}
  const S = (o) => snap({ cells: b, marks: { ...marks }, vars: [{ name: 'seen', kind: 'set', value: [...seen] }, { name: 'res', value: `[${res.join(',')}]` }], ...o })
  S({ line: [3, 4], speaker: 'K', say: T(`nums1 = [${a.join(',')}] 放进集合，重复的只留一个。下面逐个检查 nums2。`, `Put nums1 = [${a.join(',')}] into a set, dropping duplicates. Then check nums2 one by one.`) })
  b.forEach((v, i) => {
    if (seen.has(v)) {
      seen.delete(v)
      res.push(v)
      marks[i] = 'add'
      S({ line: [6, 7, 8], speaker: 'K', mood: 'happy', say: T(`${v} 在集合里：收下，并从集合删掉，避免重复收。`, `${v} is in the set: take it and remove it so it is not taken twice.`) })
    } else {
      marks[i] = 'drop'
      S({ line: 6, speaker: 'K', say: T(`${v} 不在集合里，跳过。`, `${v} is not in the set: skip.`) })
    }
  })
  S({ line: 9, speaker: 'K', mood: 'happy', say: T(`检查完毕。答案 = [${res.join(',')}]。`, `All checked. Answer = [${res.join(',')}].`) })
  return steps
}
