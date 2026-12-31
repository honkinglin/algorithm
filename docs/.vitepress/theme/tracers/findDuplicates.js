// Leetcode 442 · 数组中重复的数据
// 故事：数字 x 去敲第 x 号门，门上已经有记号说明来过一次。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def findDuplicates(self, nums: List[int]) -> List[int]:
        res = []
        for v in nums:
            x = abs(v)
            if nums[x - 1] < 0:
                res.append(x)
            else:
                nums[x - 1] = -nums[x - 1]
        return res
`

export function trace({ nums = '' } = {}) {
  const a = (Array.isArray(nums) ? nums : String(nums).match(/-?\d+/g) || []).map(Number)
  const n = a.length
  if (!n || n > 10 || a.some((x) => x < 1 || x > n || a.filter((y) => y === x).length > 2)) return only([], T('请输入 1 到 10 个数，值在 1 到 n 之间，每个最多出现两次。', 'Enter 1 to 10 numbers, each from 1 to n and appearing at most twice.'))
  const { steps, snap } = makeRecorder(a)
  const res = []
  const marks = () => Object.fromEntries(a.map((v, i) => [i, v < 0 ? 'drop' : null]).filter((e) => e[1]))
  const S = (now, o) => snap({ cells: [...a], marks: { ...marks(), ...now }, vars: [{ name: 'res', value: `[${res.join(',')}]` }], ...o })
  S({}, { line: 3, speaker: 'K', say: T('数字 x 对应下标 x-1。用负号当作“来过”的记号。', 'Number x owns index x-1. A minus sign marks it as seen.') })
  for (let i = 0; i < n; i++) {
    const x = Math.abs(a[i])
    if (a[x - 1] < 0) {
      res.push(x)
      S({ [i]: 'probe', [x - 1]: 'conflict' }, { line: [6, 7], speaker: 'K', mood: 'happy', say: T(`看到 ${x}，下标 ${x - 1} 已经是负数：${x} 出现过两次。`, `See ${x}: index ${x - 1} is already negative, so ${x} appears twice.`) })
    } else {
      a[x - 1] = -a[x - 1]
      S({ [i]: 'probe', [x - 1]: 'add' }, { line: [8, 9], speaker: 'K', say: T(`看到 ${x}，把下标 ${x - 1} 变成负数。`, `See ${x}: make index ${x - 1} negative.`) })
    }
  }
  S({}, { line: 10, speaker: 'K', mood: 'happy', say: T(`查完了。答案 = [${res.join(',')}]。`, `All checked. Answer = [${res.join(',')}].`) })
  return steps
}
