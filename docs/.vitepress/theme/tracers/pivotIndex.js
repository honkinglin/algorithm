// Leetcode 724 · 寻找数组的中心下标
// 故事：跷跷板。先称出总重 total；每走到一个位置，左边已经称过（left_sum），
// 右边 = 总重 − 左边 − 自己，不用再称。
import { makeRecorder, only } from './_kit.js'

export const code = `class Solution:
    def pivotIndex(self, nums: List[int]) -> int:
        total = sum(nums)
        left_sum = 0
        for i, num in enumerate(nums):
            if left_sum == total - num - left_sum:
                return i
            left_sum += num
        return -1
`

export function trace({ nums = [] } = {}) {
  const cells = nums.map(String)
  if (!nums.length) return only(cells, '请输入至少一个数字。')
  const { steps, snap } = makeRecorder(cells)
  const total = nums.reduce((a, b) => a + b, 0)
  let left = 0
  const S = (o) => snap({ vars: [{ name: 'total', value: total }, { name: 'left_sum', value: left }, ...(o.right != null ? [{ name: 'right_sum', value: total - nums[o.right] - left }] : [])], ...o })
  S({ line: [3, 4], say: `准备：先称出全部的总和 total = ${total}。left_sum 从 0 开始。` })
  for (let i = 0; i < nums.length; i++) {
    const right = total - nums[i] - left
    const marks = {}
    for (let j = 0; j < i; j++) marks[j] = 'add'
    for (let j = i + 1; j < nums.length; j++) marks[j] = 'warn'
    marks[i] = 'probe'
    if (left === right) {
      S({
        line: [5, 6, 7], right: i, marks, speaker: 'R', mood: 'happy', moodR: 'happy',
        say: `支点放在下标 ${i}：左边 ${left}，右边 ${total} − ${nums[i]} − ${left} = ${right}，一样重，平衡了！`,
      })
      S({ line: 7, marks, right: i, say: `最靠左的中心下标是 ${i}，答案 = ${i}。` })
      return steps
    }
    S({
      line: [5, 6, 8], right: i, marks, speaker: 'R',
      say: `支点放在下标 ${i}：左边 ${left}，右边 ${total} − ${nums[i]} − ${left} = ${right}，${left < right ? '右边更重' : '左边更重'}，不平衡。把 ${nums[i]} 并进左边。`,
    })
    left += nums[i]
  }
  S({ line: 9, say: '每个位置都试过了，没有平衡的支点，答案 = -1。' })
  return steps
}
