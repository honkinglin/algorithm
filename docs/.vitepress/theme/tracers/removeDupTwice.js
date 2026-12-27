// Leetcode 80 · 删除有序数组中的重复项 II
// 故事：队里同一个号码最多留两位，看看往前数第二位是不是自己。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def removeDuplicates(self, nums: List[int]) -> int:
        k = 0
        for x in nums:
            if k < 2 or x != nums[k - 2]:
                nums[k] = x
                k += 1
        return k
`

export function trace({ nums = [] } = {}) {
  const A = [...nums]
  if (!A.length || A.length > 12 || A.some((v, i) => i && A[i - 1] > v)) return only([], T('请输入 1 到 12 个从小到大排好的整数。', 'Enter 1 to 12 integers in ascending order.'))
  const { steps, snap } = makeRecorder(A)
  let k = 0
  const S = (i, marks, o) => snap({ cells: [...A], marks, left: k, right: i, vars: [{ name: 'k', value: String(k) }], ...o })
  const kept = () => Object.fromEntries(Array.from({ length: k }, (_, j) => [j, 'add']))
  S(0, {}, { line: 3, speaker: 'K', say: T('小L 是下一个写入位置 k，小R 在读数。', 'L marks the next write position k, R reads.') })
  for (let i = 0; i < A.length; i++) {
    const x = A[i]
    if (k < 2 || x !== A[k - 2]) {
      A[k] = x
      k++
      S(i, kept(), { line: [5, 6, 7], speaker: 'K', say: T(`${x} 可以保留，写到下标 ${k - 1}。`, `${x} may stay; write it at index ${k - 1}.`) })
    } else {
      S(i, { ...kept(), [i]: 'conflict', [k - 2]: 'warn' }, { line: [4, 5], speaker: 'K', mood: 'surprised', say: T(`往前数第二个已经是 ${x}，说明留够两个了，跳过。`, `The element two back is already ${x}, so two are kept: skip it.`) })
    }
  }
  S(A.length, kept(), { line: 8, speaker: 'K', mood: 'happy', say: T(`k = ${k}，前 k 个就是结果。答案 = [${A.slice(0, k).join(',')}]。`, `k = ${k} and the first k elements are the result. Answer = [${A.slice(0, k).join(',')}].`) })
  return steps
}
