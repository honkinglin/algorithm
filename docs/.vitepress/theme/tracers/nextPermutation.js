// Leetcode 31 · 下一个排列
// 故事：密码锁要拨到「只大一点点」的下一个数：改动越靠右越好。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def nextPermutation(self, nums: List[int]) -> None:
        i = len(nums) - 2
        while i >= 0 and nums[i] >= nums[i + 1]:
            i -= 1
        if i >= 0:
            j = len(nums) - 1
            while nums[j] <= nums[i]:
                j -= 1
            nums[i], nums[j] = nums[j], nums[i]
        nums[i + 1:] = reversed(nums[i + 1:])
`

export function trace({ nums = [] } = {}) {
  if (!nums.length || nums.length > 8) return only([], T('请输入 1 到 8 个数字。', 'Enter 1 to 8 numbers.'))
  const a = [...nums]
  const n = a.length
  const { steps, snap } = makeRecorder([])
  const S = (o) => snap({ cells: a.map(String), ...o })
  let i = n - 2
  S({ line: 3, speaker: 'K', say: T('目标：变成比现在大、但大得最少的排列。所以从右边开始找能改的地方。', 'Goal: the arrangement that is bigger than this one by as little as possible, so look for a change from the right.') })
  while (i >= 0 && a[i] >= a[i + 1]) {
    S({ line: [4, 5], speaker: 'K', marks: { [i]: 'probe', [i + 1]: 'probe' }, say: T(`${a[i]} 不比右边的 ${a[i + 1]} 小，这一段还是从大到小，继续往左。`, `${a[i]} is not smaller than ${a[i + 1]} on its right: the tail is still descending, so move left.`) })
    i--
  }
  if (i >= 0) {
    S({ line: 6, speaker: 'K', mood: 'surprised', marks: { [i]: 'warn' }, say: T(`找到了：下标 ${i} 的 ${a[i]} 比右边小，它右边已经是最大的排法，只能动它。`, `Found it: ${a[i]} at index ${i} is smaller than its right neighbor. Everything after it is already at its largest, so this one must change.`) })
    let j = n - 1
    while (a[j] <= a[i]) j--
    S({ line: [7, 8, 9], speaker: 'K', marks: { [i]: 'warn', [j]: 'probe' }, say: T(`从最右边往左，找第一个比 ${a[i]} 大的数：是 ${a[j]}。`, `Scanning from the far right, the first number bigger than ${a[i]} is ${a[j]}.`) })
    ;[a[i], a[j]] = [a[j], a[i]]
    S({ line: 10, speaker: 'K', marks: { [i]: 'add', [j]: 'add' }, say: T('交换它们。这一位变大了一点点。', 'Swap them. This position just grew by the smallest possible amount.') })
  } else {
    S({ line: 6, speaker: 'K', mood: 'surprised', say: T('整个数组从大到小，已经是最大的排列，直接翻回最小的。', 'The whole array is descending, so it is already the largest: flip it back to the smallest.') })
  }
  for (let l = i + 1, r = n - 1; l < r; l++, r--) [a[l], a[r]] = [a[r], a[l]]
  const tail = Object.fromEntries(a.map((_, k) => [k, 'add']).slice(i + 1))
  S({ line: 11, speaker: 'K', mood: 'happy', marks: tail, say: T(`后面那段是从大到小的，翻过来就最小了。答案 = [${a.join(',')}]。`, `The tail is descending, so reversing it makes it as small as possible. Answer = [${a.join(',')}].`) })
  return steps
}
