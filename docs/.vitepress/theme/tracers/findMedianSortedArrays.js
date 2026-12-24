// Leetcode 4 · 寻找两个正序数组的中位数
// 故事：两队同学按身高排好，各切一刀，让左边两段合起来正好是矮的那一半。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def findMedianSortedArrays(self, nums1: List[int], nums2: List[int]) -> float:
        a, b = nums1, nums2
        if len(a) > len(b):
            a, b = b, a
        m, n = len(a), len(b)
        half = (m + n + 1) // 2
        lo, hi = 0, m
        while lo <= hi:
            i = (lo + hi) // 2
            j = half - i
            al = a[i - 1] if i else float('-inf')
            ar = a[i] if i < m else float('inf')
            bl = b[j - 1] if j else float('-inf')
            br = b[j] if j < n else float('inf')
            if al > br:
                hi = i - 1
            elif bl > ar:
                lo = i + 1
            else:
                if (m + n) % 2:
                    return max(al, bl)
                return (max(al, bl) + min(ar, br)) / 2
`

const sorted = (x) => x.every((v, i) => !i || x[i - 1] <= v)
const show = (v) => (v === -Infinity ? '-∞' : v === Infinity ? '+∞' : String(v))

export function trace({ nums1 = [], nums2 = [] } = {}) {
  if (!nums1.length && !nums2.length) return only([], T('两个数组不能都为空。', 'The two arrays cannot both be empty.'))
  if (nums1.length > 7 || nums2.length > 7) return only([], T('每个数组最多 7 个数。', 'At most 7 numbers per array.'))
  if (!sorted(nums1) || !sorted(nums2)) return only([], T('两个数组都要从小到大排好。', 'Both arrays must be sorted in increasing order.'))
  const swapped = nums1.length > nums2.length
  const a = swapped ? nums2 : nums1
  const b = swapped ? nums1 : nums2
  const m = a.length
  const n = b.length
  const half = (m + n + 1) >> 1
  const { steps, snap } = makeRecorder([])
  const row = (label, x, cut) => ({
    label,
    cells: x.length ? [...x] : ['-'],
    marks: cut === null ? {} : Object.fromEntries(x.map((_, k) => [k, k === cut - 1 || k === cut ? 'probe' : k < cut ? 'add' : null]).filter((e) => e[1])),
  })
  const S = (i, j, vars, o) => snap({ cells: [], table: { cols: false, rows: [row('a', a, i), row('b', b, j)] }, vars, ...o })
  S(null, null, [{ name: 'half', value: half }], { line: [3, 4, 5, 6, 7, 8], speaker: 'K', say: T(`在短的数组 a 上二分切口。左边两段一共要有 ${half} 个数。`, `Binary search the cut on the shorter array a. The two left parts must hold ${half} numbers together.`) })
  let lo = 0
  let hi = m
  while (lo <= hi) {
    const i = (lo + hi) >> 1
    const j = half - i
    const al = i ? a[i - 1] : -Infinity
    const ar = i < m ? a[i] : Infinity
    const bl = j ? b[j - 1] : -Infinity
    const br = j < n ? b[j] : Infinity
    const vars = [{ name: 'i', value: i }, { name: 'j', value: j }, { name: 'lo', value: lo }, { name: 'hi', value: hi }]
    S(i, j, vars, { line: [10, 11, 12, 13, 14, 15], speaker: 'K', say: T(`a 切下 ${i} 个，b 切下 ${j} 个。切口两侧：a 是 ${show(al)} | ${show(ar)}，b 是 ${show(bl)} | ${show(br)}。`, `Take ${i} from a and ${j} from b. Around the cuts: a has ${show(al)} | ${show(ar)}, b has ${show(bl)} | ${show(br)}.`) })
    if (al > br) {
      S(i, j, vars, { line: [16, 17], speaker: 'K', mood: 'surprised', say: T(`a 左边的 ${show(al)} 比 b 右边的 ${show(br)} 大：a 切多了，往左挪。`, `${show(al)} on the left of a exceeds ${show(br)} on the right of b: a gave too many, move left.`) })
      hi = i - 1
    } else if (bl > ar) {
      S(i, j, vars, { line: [18, 19], speaker: 'K', mood: 'surprised', say: T(`b 左边的 ${show(bl)} 比 a 右边的 ${show(ar)} 大：a 切少了，往右挪。`, `${show(bl)} on the left of b exceeds ${show(ar)} on the right of a: a gave too few, move right.`) })
      lo = i + 1
    } else {
      const left = Math.max(al, bl)
      const odd = (m + n) % 2
      const med = odd ? left : (left + Math.min(ar, br)) / 2
      S(i, j, vars, { line: odd ? [21, 22] : [23], speaker: 'K', mood: 'happy', say: odd ? T(`切对了。总数是奇数，左半的最大值就是中位数。答案 = ${med}。`, `The cut is right. The total is odd, so the largest on the left is the median. Answer = ${med}.`) : T(`切对了。总数是偶数，取左半最大 ${left} 和右半最小 ${Math.min(ar, br)} 的平均。答案 = ${med}。`, `The cut is right. The total is even, so average the left maximum ${left} and the right minimum ${Math.min(ar, br)}. Answer = ${med}.`) })
      return steps
    }
  }
  return steps
}
