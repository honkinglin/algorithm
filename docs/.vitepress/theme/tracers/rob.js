// Leetcode 198 · 打家劫舍
// 故事：沿街偷东西，不能偷相邻的两家。每到一家，选「偷」还是「不偷」，哪个赚得多就选哪个。
import { makeRecorder, only } from './_kit.js'

export const code = `class Solution:
    def rob(self, nums: List[int]) -> int:
        n = len(nums)
        if n == 1:
            return nums[0]
        f = [0] * n
        f[0] = nums[0]
        f[1] = max(nums[0], nums[1])
        for i in range(2, n):
            f[i] = max(f[i - 1], f[i - 2] + nums[i])
        return f[n - 1]
`

export function trace({ nums = [] } = {}) {
  if (!nums.length) return only([], '请输入至少一个数字（每间房的金额）。')
  if (nums.length > 12) return only([], '最多 12 间房。')
  const n = nums.length
  const { steps, snap } = makeRecorder([])
  if (n === 1) {
    snap({ cells: [], table: { rows: [{ label: 'nums', cells: [...nums], marks: { 0: 'add' } }] }, vars: [], line: [4, 5], speaker: 'K', mood: 'happy', say: `只有一间房，当然偷它。答案 = ${nums[0]}。` })
    return steps
  }
  const f = Array(n).fill('')
  const T = (fm, nm, notes) => ({ rows: [{ label: '金额 nums', cells: [...nums], marks: nm }, { label: '最多 f', cells: [...f], marks: fm, notes }] })
  f[0] = nums[0]
  f[1] = Math.max(nums[0], nums[1])
  snap({ cells: [], table: T({ 0: 'add', 1: 'add' }, {}), vars: [], line: [6, 7, 8], speaker: 'K', say: `f[i] 表示「只考虑前 i+1 间房，最多能偷多少」。只有第 0 间，只能偷它：f[0] = ${nums[0]}。前两间不能都偷，偷金额大的那间：f[1] = max(${nums[0]}, ${nums[1]}) = ${f[1]}。` })
  const done = { 0: 'add', 1: 'add' }
  for (let i = 2; i < n; i++) {
    const skip = f[i - 1]
    const take = f[i - 2] + nums[i]
    f[i] = Math.max(skip, take)
    snap({ cells: [], table: T({ ...done, [i]: 'probe', [i - 1]: 'warn', [i - 2]: 'warn' }, { [i]: 'probe' }, { [i - 1]: '不偷我', [i - 2]: '偷我' }), vars: [{ name: 'i', value: i }], line: [9, 10], speaker: 'K', mood: 'happy', say: `到第 ${i} 间（金额 ${nums[i]}）：不偷它，最多还是 f[${i - 1}] = ${skip}；偷它，就不能偷前一间，是 f[${i - 2}] + ${nums[i]} = ${f[i - 2]} + ${nums[i]} = ${take}。取大的：f[${i}] = ${f[i]}。` })
    done[i] = 'add'
  }
  snap({ cells: [], table: T({ ...done }, {}), vars: [], line: [11], speaker: 'K', mood: 'happy', say: `最后一间房处理完，f[${n - 1}] 就是答案。答案 = ${f[n - 1]}。` })
  return steps
}
