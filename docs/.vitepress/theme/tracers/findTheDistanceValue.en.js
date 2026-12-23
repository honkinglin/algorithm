// (English narration)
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
  if (!arr1.length || !arr2.length) return only(arr2.map(String), 'Both arrays need at least one number.')
  if (arr1.length > 5 || arr2.length > 10) return only(arr2.map(String), 'At most 5 numbers in arr1 and 10 in arr2.')
  if (d < 0) return only(arr2.map(String), 'd cannot be negative.')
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

  snap({ cells: raw, line: 15, speaker: 'N', vars: [{ name: 'd', value: d }], say: `arr2 = [${arr2.join(',')}] is a row of mines, still unordered. Binary search needs order, so line them up first. Everyone in arr1 stands at num and checks the stretch [num-${d}, num+${d}] for mines.` })
  snap({ line: 16, speaker: 'N', vars: [{ name: 'd', value: d }, { name: 'count', value: 0 }], say: `Sorted: [${sorted.join(',')}]. Check the people in arr1 one by one; each with no mine nearby adds 1 to count.` })

  for (const num of arr1) {
    const low = num - d
    const high = num + d
    left = 0
    right = n - 1
    let found = false
    const v0 = view(n, left, right)
    snap({ left, right, ...v0, vars: V(num, low, high), line: [17, 18, 4], speaker: 'N', say: `Now num = ${num}: the range to check is [${low}, ${high}]. L is at the far left, R at the far right.` })
    while (left <= right) {
      const mid = Math.floor((left + right) / 2)
      const v = view(n, left, right, mid)
      const x = sorted[mid]
      if (x >= low && x <= high) {
        v.marks[mid] = 'conflict'
        snap({ left, right, ...v, vars: V(num, low, high, mid), line: [5, 6, 7, 8], speaker: 'M', mood: 'surprised', say: `Open index ${mid}: ${x}, inside [${low}, ${high}]: a mine! This one does not count.` })
        found = true
        break
      }
      if (x < low) {
        v.marks[mid] = 'probe'
        snap({ left, right, ...v, vars: V(num, low, high, mid), line: [5, 6, 7, 9, 10], speaker: 'L', say: `Open index ${mid}: ${x}, below ${low}, left of the range. The range can only be to the right: left = ${mid + 1}.` })
        left = mid + 1
      } else {
        v.marks[mid] = 'probe'
        snap({ left, right, ...v, vars: V(num, low, high, mid), line: [5, 6, 7, 9, 11, 12], speaker: 'R', say: `Open index ${mid}: ${x}, above ${high}, right of the range. The range can only be to the left: right = ${mid - 1}.` })
        right = mid - 1
      }
    }
    if (!found) {
      count++
      snap({ left, right, ...view(n, left, right), vars: V(num, low, high), line: [5, 13, 17, 18, 19], speaker: 'N', mood: 'happy', say: `The range is empty and no number falls in [${low}, ${high}]: ${num} qualifies, count = ${count}.` })
    } else {
      snap({ left, right, ...view(n, left, right), vars: V(num, low, high), line: [17, 18], speaker: 'N', say: `There is a mine near ${num}, not counted, count stays ${count}.` })
    }
  }
  snap({ line: 20, vars: [{ name: 'count', value: count }], speaker: 'N', mood: 'happy', say: `Everyone has been checked. Answer = ${count}.` })
  return steps
}
