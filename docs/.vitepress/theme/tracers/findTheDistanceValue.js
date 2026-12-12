// Leetcode 1385 · 两个数组间的距离值
// 故事：arr2 是排好队的地雷。arr1 的每个人站在 x，要看 [x-d, x+d] 这段路上有没有雷。
// 二分「有没有雷落在这个范围里」：碰到范围内的数就是有雷；太小往右找，太大往左找。
import { makeRecorder, only } from './_kit.js'
import { view } from './_bs.js'

export const code = `class Solution:
    def findTheDistanceValue(self, arr1: List[int], arr2: List[int], d: int) -> int:
        def in_range(nums, low, high):
            left, right = 0, len(nums) - 1
            while left <= right:
                mid = (left + right) // 2
                if low <= nums[mid] <= high:
                    return True
                elif nums[mid] < low:
                    left = mid + 1
                else:
                    right = mid - 1
            return False

        arr2.sort()
        count = 0
        for num in arr1:
            if not in_range(arr2, num - d, num + d):
                count += 1
        return count
`

export function trace({ arr1 = [], arr2 = [], d = 0 } = {}) {
  if (!arr1.length || !arr2.length) return only(arr2.map(String), '两个数组都至少要有一个数字。')
  if (arr1.length > 5 || arr2.length > 10) return only(arr2.map(String), 'arr1 最多 5 个数字，arr2 最多 10 个数字。')
  if (d < 0) return only(arr2.map(String), 'd 不能是负数。')
  const raw = arr2.map(String)
  const sorted = [...arr2].sort((a, b) => a - b)
  const cells = sorted.map(String)
  const n = sorted.length
  const { steps, snap } = makeRecorder(cells)
  let count = 0
  let left = 0
  let right = n - 1
  const V = (num, low, high, mid = null) => [
    { name: 'num', value: num }, { name: 'low', value: low }, { name: 'high', value: high },
    { name: 'left', value: left }, { name: 'right', value: right },
    ...(mid !== null ? [{ name: 'mid', value: mid }] : []), { name: 'count', value: count },
  ]

  snap({ cells: raw, line: 15, speaker: 'N', vars: [{ name: 'd', value: d }], say: `arr2 = [${arr2.join(',')}] 是一排地雷，位置还是乱的。二分的前提是有序，所以先排队。arr1 里每个人站在 num，要看 [num-${d}, num+${d}] 这段路上有没有雷。` })
  snap({ line: 16, speaker: 'N', vars: [{ name: 'd', value: d }, { name: 'count', value: 0 }], say: `排好了：[${sorted.join(',')}]。对 arr1 里的人一个个检查，没有雷的人 count 加 1。` })

  for (const num of arr1) {
    const low = num - d
    const high = num + d
    left = 0
    right = n - 1
    let found = false
    const v0 = view(n, left, right)
    snap({ left, right, ...v0, vars: V(num, low, high), line: [17, 18, 4], speaker: 'N', say: `轮到 num = ${num}：要看的范围是 [${low}, ${high}]。小L在最左边，小R在最右边。` })
    while (left <= right) {
      const mid = Math.floor((left + right) / 2)
      const v = view(n, left, right, mid)
      const x = sorted[mid]
      if (x >= low && x <= high) {
        v.marks[mid] = 'conflict'
        snap({ left, right, ...v, vars: V(num, low, high, mid), line: [5, 6, 7, 8], speaker: 'M', mood: 'surprised', say: `翻开下标 ${mid}，是 ${x}，落在 [${low}, ${high}] 里：有雷！这个人不算数。` })
        found = true
        break
      }
      if (x < low) {
        v.marks[mid] = 'probe'
        snap({ left, right, ...v, vars: V(num, low, high, mid), line: [5, 6, 7, 9, 10], speaker: 'L', say: `翻开下标 ${mid}，是 ${x}，比 ${low} 还小，在范围左边。范围只可能在右边：left = ${mid + 1}。` })
        left = mid + 1
      } else {
        v.marks[mid] = 'probe'
        snap({ left, right, ...v, vars: V(num, low, high, mid), line: [5, 6, 7, 9, 11, 12], speaker: 'R', say: `翻开下标 ${mid}，是 ${x}，比 ${high} 还大，在范围右边。范围只可能在左边：right = ${mid - 1}。` })
        right = mid - 1
      }
    }
    if (!found) {
      count++
      snap({ left, right, ...view(n, left, right), vars: V(num, low, high), line: [5, 13, 17, 18, 19], speaker: 'N', mood: 'happy', say: `区间空了，没有任何一个数落在 [${low}, ${high}] 里：${num} 符合要求，count = ${count}。` })
    } else {
      snap({ left, right, ...view(n, left, right), vars: V(num, low, high), line: [17, 18], speaker: 'N', say: `${num} 附近有雷，不计数，count 还是 ${count}。` })
    }
  }
  snap({ line: 20, vars: [{ name: 'count', value: count }], speaker: 'N', mood: 'happy', say: `所有人都检查完了。答案 = ${count}。` })
  return steps
}
