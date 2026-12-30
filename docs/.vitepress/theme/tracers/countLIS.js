// Leetcode 673 · 最长递增子序列的个数
// 故事：每个位置记两本账：以我结尾最长多长，这样的走法有几种。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def findNumberOfLIS(self, nums: List[int]) -> int:
        n = len(nums)
        ln, cnt = [1] * n, [1] * n
        for i in range(n):
            for j in range(i):
                if nums[j] < nums[i]:
                    if ln[j] + 1 > ln[i]:
                        ln[i], cnt[i] = ln[j] + 1, cnt[j]
                    elif ln[j] + 1 == ln[i]:
                        cnt[i] += cnt[j]
        best = max(ln)
        return sum(c for l, c in zip(ln, cnt) if l == best)
`

export function trace({ nums = [] } = {}) {
  const a = (Array.isArray(nums) ? nums : String(nums).split(',')).map(Number)
  if (!a.length || a.length > 8 || a.some((v) => !Number.isInteger(v))) return only([], T('请输入 1 到 8 个整数。', 'Enter 1 to 8 integers.'))
  const n = a.length
  const ln = Array(n).fill(1)
  const cnt = Array(n).fill(1)
  const { steps, snap } = makeRecorder([])
  const table = (marks = {}) => ({ cols: a.map((_, i) => i), rows: [{ label: 'nums', cells: [...a], marks }, { label: 'ln', cells: [...ln], marks }, { label: 'cnt', cells: [...cnt], marks }] })
  const S = (marks, o) => snap({ cells: [], table: table(marks), ...o })
  S({}, { line: 4, speaker: 'K', say: T('ln[i] 是以 i 结尾的最长递增子序列长度，cnt[i] 是这样的子序列个数。开始都是 1（只有自己）。', 'ln[i] is the longest increasing subsequence ending at i and cnt[i] how many there are. Both start at 1: just itself.') })
  for (let i = 0; i < n; i++) {
    const from = []
    for (let j = 0; j < i; j++) {
      if (a[j] >= a[i]) continue
      if (ln[j] + 1 > ln[i]) { ln[i] = ln[j] + 1; cnt[i] = cnt[j]; from.length = 0; from.push(j) }
      else if (ln[j] + 1 === ln[i]) { cnt[i] += cnt[j]; from.push(j) }
    }
    const marks = { [i]: 'add' }
    from.forEach((j) => { marks[j] = 'probe' })
    S(marks, { line: from.length ? [7, 8, 9, 10, 11] : [6, 7], speaker: 'K', say: from.length ? T(`${a[i]} 最长接在下标 ${from.join('、')} 后面：长度 ${ln[i]}，走法 ${cnt[i]} 种。`, `${a[i]} extends index ${from.join(', ')} best: length ${ln[i]}, ${cnt[i]} way(s).`) : T(`${a[i]} 前面没有更小的数，长度 1，走法 1。`, `Nothing smaller comes before ${a[i]}: length 1, one way.`) })
  }
  const best = Math.max(...ln)
  const ends = ln.map((l, i) => (l === best ? i : null)).filter((i) => i !== null)
  const ans = ends.reduce((s, i) => s + cnt[i], 0)
  S(Object.fromEntries(ends.map((i) => [i, 'add'])), { line: [12, 13], speaker: 'K', mood: 'happy', say: T(`最长长度是 ${best}，把这些结尾的走法加起来。答案 = ${ans}。`, `The longest length is ${best}; add up the ways over those endings. Answer = ${ans}.`) })
  return steps
}
