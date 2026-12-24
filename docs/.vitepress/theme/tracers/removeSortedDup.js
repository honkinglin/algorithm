// Leetcode 26 · 删除有序数组中的重复项
// 故事：书架已经按编号排好，同样的书挨在一起；小R 一本本看，遇到新书就让小L 摆到前排。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def removeDuplicates(self, nums: List[int]) -> int:
        if not nums:
            return 0
        k = 1
        for i in range(1, len(nums)):
            if nums[i] != nums[k - 1]:
                nums[k] = nums[i]
                k += 1
        return k
`

export function trace({ nums = [] } = {}) {
  const a = [...nums]
  if (a.length > 12 || a.some((x, i) => i && x < a[i - 1])) return only(a, T('nums 要从小到大排好，最多 12 个数。', 'nums must be sorted in ascending order, at most 12 numbers.'))
  if (!a.length) return only([], T('数组是空的。答案 = 0。', 'The array is empty. Answer = 0.'))
  const { steps, snap } = makeRecorder(a)
  let k = 1
  const S = (i, o) => snap({ cells: [...a], left: k < a.length ? k : null, right: i, window: [0, k - 1], vars: [{ name: 'k', value: k }], ...o })
  S(null, { line: 5, speaker: 'L', say: T('第一个数一定保留。高亮区是整理好的前排，k 是前排的长度，也是下一个空位。', 'The first number always stays. The highlighted front row is tidy; k is its length and the next free slot.') })
  for (let i = 1; i < a.length; i++) {
    const x = a[i]
    if (x !== a[k - 1]) {
      a[k] = x
      k++
      S(i, { line: [7, 8, 9], speaker: 'R', mood: 'happy', marks: { [k - 1]: 'add' }, say: T(`${x} 是没见过的新数，摆到下标 ${k - 1}，k 变成 ${k}。`, `${x} is new: put it at index ${k - 1}, and k becomes ${k}.`) })
    } else {
      S(i, { line: [6, 7], speaker: 'R', marks: { [i]: 'drop' }, say: T(`${x} 和前排最后一个一样，跳过。`, `${x} equals the last one in the front row, so skip it.`) })
    }
  }
  snap({ cells: [...a], window: [0, k - 1], vars: [{ name: 'k', value: k }], line: 10, speaker: 'L', mood: 'happy', say: T(`看完了，前 ${k} 个就是去重后的结果。答案 = ${k}。`, `Done: the first ${k} entries are the distinct values. Answer = ${k}.`) })
  return steps
}
