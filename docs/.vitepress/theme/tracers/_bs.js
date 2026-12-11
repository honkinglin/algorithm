// 二分查找共用：把 [left, right] 之外的格子标成「已排除」，并摆好 L / R / M 三个指针
import { win } from './_kit.js'

export function view(n, left, right, mid = null) {
  const marks = {}
  for (let i = 0; i < n; i++) if (i < left || i > right) marks[i] = 'drop'
  const pointers = []
  if (n) {
    if (left >= 0 && left <= n) pointers.push({ name: 'L', index: left })
    if (right >= 0 && right < n) pointers.push({ name: 'R', index: right })
    if (mid !== null) pointers.push({ name: 'M', index: mid })
  }
  return { marks, pointers, window: win(left, right) }
}

// 输入检查：升序、不太长
export function checkSorted(nums, max = 12) {
  if (nums.length > max) return `最多 ${max} 个数字。`
  if (nums.some((v, i) => i && v < nums[i - 1])) return '数组要从小到大排好序（二分查找的前提）。'
  return null
}
