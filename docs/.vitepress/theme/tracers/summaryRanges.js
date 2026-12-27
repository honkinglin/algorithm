// Leetcode 228 · 汇总区间
// 故事：连号的座位合成一段来报。
import { makeRecorder, only, win } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def summaryRanges(self, nums: List[int]) -> List[str]:
        res = []
        i, n = 0, len(nums)
        while i < n:
            j = i
            while j + 1 < n and nums[j + 1] == nums[j] + 1:
                j += 1
            res.append(str(nums[i]) if i == j else f'{nums[i]}->{nums[j]}')
            i = j + 1
        return res
`

export function trace({ nums = [] } = {}) {
  const A = [...nums]
  if (!A.length || A.length > 12 || A.some((v, i) => i && A[i - 1] >= v)) return only([], T('请输入 1 到 12 个从小到大、互不相同的整数。', 'Enter 1 to 12 distinct integers in ascending order.'))
  const { steps, snap } = makeRecorder(A)
  const res = []
  const S = (i, j, o) => snap({ cells: A, left: i, right: j, window: win(i, j), vars: [{ name: 'res', value: res.join('  ') || '-' }], ...o })
  S(0, 0, { line: [3, 4], speaker: 'K', say: T('小L 是一段的开头，小R 往右找连号。', 'L starts a run, R walks right while the numbers stay consecutive.') })
  let i = 0
  while (i < A.length) {
    let j = i
    while (j + 1 < A.length && A[j + 1] === A[j] + 1) {
      j++
      S(i, j, { line: [7, 8], speaker: 'K', say: T(`${A[j]} 紧接着 ${A[j - 1]}，并进这一段。`, `${A[j]} follows ${A[j - 1]}, so extend the run.`) })
    }
    res.push(i === j ? String(A[i]) : `${A[i]}->${A[j]}`)
    S(i, j, { line: [9, 10], speaker: 'K', mood: 'happy', say: T(`这一段到头了，记下 ${res[res.length - 1]}。`, `The run ends; record ${res[res.length - 1]}.`) })
    i = j + 1
  }
  S(A.length, A.length, { line: 11, speaker: 'K', mood: 'happy', say: T(`答案 = ${JSON.stringify(res)}。`, `Answer = ${JSON.stringify(res)}.`) })
  return steps
}
