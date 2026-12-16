// Leetcode 53 · 最大子数组和
// 故事：一路往前走，手里拿着「以当前位置结尾的最大和」。前面带来的是正数就接着，是负数就扔掉重新开始。
import { makeRecorder, only } from './_kit.js'

export const code = `class Solution:
    def maxSubArray(self, nums: List[int]) -> int:
        curr = best = nums[0]
        for x in nums[1:]:
            curr = max(x, curr + x)
            best = max(best, curr)
        return best
`

export function trace({ nums = [] } = {}) {
  if (!nums.length) return only([], '请输入至少一个数字。')
  if (nums.length > 12) return only([], '最多 12 个数。')
  const n = nums.length
  const { steps, snap } = makeRecorder([])
  const curr = Array(n).fill('')
  let cur = nums[0]
  let best = nums[0]
  let s = 0
  let bs = 0
  let be = 0
  curr[0] = cur
  const T = (i) => {
    const nm = {}
    for (let k = bs; k <= be; k++) nm[k] = 'add'
    const cm = {}
    for (let k = 0; k < n; k++) if (curr[k] !== '') cm[k] = 'add'
    if (i !== null) { cm[i] = 'probe'; nm[i] = nm[i] || 'probe' }
    return { rows: [{ label: '数 nums', cells: [...nums], marks: nm }, { label: '以我结尾的最大和 curr', cells: [...curr], marks: cm }] }
  }
  const vars = () => [{ name: 'curr', value: cur }, { name: 'best', value: best }]
  snap({ cells: [], table: T(0), vars: vars(), line: [3], speaker: 'K', say: `curr 表示「以当前这个数结尾的子数组，最大和是多少」，best 是目前见过的最大和。第一个数 ${nums[0]} 只能自己单独一个：curr = best = ${nums[0]}。` })
  for (let i = 1; i < n; i++) {
    const x = nums[i]
    const join = cur + x
    const restart = x > join
    const old = cur
    cur = Math.max(x, join)
    if (restart) s = i
    curr[i] = cur
    let say = `来到 ${x}：接在前面后面是 ${old} + ${x} = ${join}，自己单独开始是 ${x}。${restart ? `前面带来的 ${old} 是负的，是拖累，扔掉，从 ${x} 重新开始。` : `前面带来的 ${old} 不是负的，接着走更大。`}curr = ${cur}。`
    if (cur > best) {
      best = cur
      bs = s
      be = i
      say += `比 best 更大，刷新 best = ${best}。`
    } else say += `没有超过 best（${best}）。`
    snap({ cells: [], table: T(i), vars: vars(), line: [4, 5, 6], speaker: 'K', mood: restart ? 'surprised' : 'happy', say })
  }
  snap({ cells: [], table: T(null), vars: vars(), line: [7], speaker: 'K', mood: 'happy', say: `全部走完，最大的子数组和是 ${best}（绿色那一段）。答案 = ${best}。` })
  return steps
}
