// Leetcode 81 · 搜索旋转排序数组 II
// 故事：有重复值时，两头和中间一样就看不出哪半边有序，只能各缩一格。
import { makeRecorder, only, win } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def search(self, nums: List[int], target: int) -> bool:
        l, r = 0, len(nums) - 1
        while l <= r:
            mid = (l + r) // 2
            if nums[mid] == target:
                return True
            if nums[l] == nums[mid] == nums[r]:
                l, r = l + 1, r - 1
            elif nums[l] <= nums[mid]:
                if nums[l] <= target < nums[mid]:
                    r = mid - 1
                else:
                    l = mid + 1
            else:
                if nums[mid] < target <= nums[r]:
                    l = mid + 1
                else:
                    r = mid - 1
        return False
`

export function trace({ nums = [], target = 0 } = {}) {
  const a = (Array.isArray(nums) ? nums : String(nums).split(',')).map(Number)
  target = Number(target)
  const rotated = a.filter((v, i) => v > a[(i + 1) % a.length]).length <= 1
  if (!a.length || a.length > 12 || a.some((v) => !Number.isInteger(v)) || !Number.isInteger(target) || !rotated) return only([], T('请输入旋转过的升序数组（最多 12 个整数，可重复）和整数 target。', 'Enter a rotated ascending array (up to 12 integers, duplicates allowed) and an integer target.'))
  const { steps, snap } = makeRecorder(a)
  let l = 0
  let r = a.length - 1
  const S = (mid, o) => snap({ cells: a, window: win(l, r), left: l <= r ? l : null, right: l <= r ? r : null, marks: mid === null ? {} : { [mid]: 'probe' }, vars: [{ name: 'target', value: target }], ...o })
  S(null, { line: 3, speaker: 'K', say: T('升序数组转了一圈，从中间切开后，至少有一半是有序的。', 'After rotating a sorted array, at least one half around the middle is still sorted.') })
  while (l <= r) {
    const mid = Math.floor((l + r) / 2)
    if (a[mid] === target) {
      S(mid, { marks: { [mid]: 'add' }, line: [6, 7], speaker: 'K', mood: 'happy', say: T(`中间就是 ${target}，找到了。答案 = true。`, `The middle is ${target}: found. Answer = true.`) })
      return steps
    }
    if (a[l] === a[mid] && a[mid] === a[r]) {
      S(mid, { line: [8, 9], speaker: 'K', mood: 'surprised', say: T(`左端、中间、右端都是 ${a[mid]}，分不清哪边有序，两端各缩一格。`, `Left, middle and right are all ${a[mid]}: the sorted side is unknown, so trim both ends.`) })
      l++
      r--
    } else if (a[l] <= a[mid]) {
      const inside = a[l] <= target && target < a[mid]
      S(mid, { line: inside ? [10, 11, 12] : [10, 11, 14], speaker: 'K', say: T(`左半边 ${a[l]}…${a[mid]} 有序，${target} ${inside ? '在里面，往左找' : '不在里面，往右找'}。`, `The left half ${a[l]}..${a[mid]} is sorted; ${target} is ${inside ? 'inside, go left' : 'not inside, go right'}.`) })
      if (inside) r = mid - 1
      else l = mid + 1
    } else {
      const inside = a[mid] < target && target <= a[r]
      S(mid, { line: inside ? [16, 17] : [16, 19], speaker: 'K', say: T(`右半边 ${a[mid]}…${a[r]} 有序，${target} ${inside ? '在里面，往右找' : '不在里面，往左找'}。`, `The right half ${a[mid]}..${a[r]} is sorted; ${target} is ${inside ? 'inside, go right' : 'not inside, go left'}.`) })
      if (inside) l = mid + 1
      else r = mid - 1
    }
  }
  S(null, { line: 20, speaker: 'K', say: T(`范围空了，没有 ${target}。答案 = false。`, `The range is empty; ${target} is absent. Answer = false.`) })
  return steps
}
