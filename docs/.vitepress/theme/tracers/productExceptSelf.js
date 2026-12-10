// Leetcode 238 · 除自身以外数组的乘积
// 故事：每个人想知道「除了我，大家乘起来是多少」，但不许用除法。
// 办法：先从左往右，记下「我左边所有人的积」；再从右往左，乘上「我右边所有人的积」。
import { makeRecorder, only } from './_kit.js'

export const code = `class Solution:
    def productExceptSelf(self, nums: List[int]) -> List[int]:
        n = len(nums)
        ans = [1] * n
        prefix = 1
        for i in range(n):
            ans[i] *= prefix
            prefix *= nums[i]
        suffix = 1
        for j in range(n - 1, -1, -1):
            ans[j] *= suffix
            suffix *= nums[j]
        return ans
`

const show = (a) => `[${a.map((x) => (x === 0 ? 0 : x)).join(',')}]`

export function trace({ nums = [] } = {}) {
  const cells = nums.map(String)
  if (!nums.length) return only(cells, '请输入至少一个数字。')
  const n = nums.length
  const { steps, snap } = makeRecorder(cells)
  const ans = Array(n).fill(1)
  let pre = 1
  let suf = 1
  const S = (o) => snap({ vars: [{ name: 'prefix', value: pre }, { name: 'suffix', value: suf }, { name: 'ans', value: show(ans) }], ...o })

  snap({ line: [3, 4], say: '准备：ans 先全填 1。第一轮从左往右收「左边的积」，第二轮从右往左再乘上「右边的积」。' })
  const marks = {}
  for (let i = 0; i < n; i++) {
    ans[i] *= pre
    const before = pre
    pre *= nums[i]
    S({
      line: [5, 6, 7, 8], right: i, marks: { ...marks, [i]: 'probe' },
      speaker: 'R', say: `第一轮，到 ${nums[i]}：ans[${i}] 记下它左边所有数的积 ${before}。然后把 ${nums[i]} 并进 prefix，prefix = ${pre}。`,
    })
    marks[i] = 'drop'
  }
  const m2 = {}
  for (let j = n - 1; j >= 0; j--) {
    const before = suf
    ans[j] *= suf
    suf *= nums[j]
    S({
      line: j === n - 1 ? [9, 10, 11, 12] : [10, 11, 12], left: j, marks: { ...m2, [j]: 'probe' },
      speaker: 'L', say: `第二轮，到 ${nums[j]}：ans[${j}] 再乘上它右边所有数的积 ${before}，变成 ${ans[j]}（左积 × 右积）。suffix 并入 ${nums[j]} 后是 ${suf}。`,
    })
    m2[j] = 'add'
  }
  S({ line: 13, marks: m2, say: `每个位置都是「左边的积 × 右边的积」，答案 = ${show(ans)}。` })
  return steps
}
