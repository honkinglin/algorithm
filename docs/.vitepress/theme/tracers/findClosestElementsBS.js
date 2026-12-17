// Leetcode 658 · 找到 K 个最接近的元素（二分找窗口起点）
// 故事：答案一定是一段连续的 k 个数。只要找到这段的起点，就在 [0, n-k] 里二分：
// 比较窗口两头——左端离 x 更远，窗口就该右移；否则不用右移。
import { makeRecorder, only, win } from './_kit.js'

export const code = `class Solution:
    def findClosestElements(self, arr: List[int], k: int, x: int) -> List[int]:
        left, right = 0, len(arr) - k
        while left < right:
            mid = (left + right) // 2
            if x - arr[mid] > arr[mid + k] - x:
                left = mid + 1
            else:
                right = mid
        return arr[left:left + k]
`

export function trace({ arr = [], k = 1, x = 0 } = {}) {
  const cells = arr.map(String)
  if (!arr.length) return only(cells, '请输入至少一个数字。')
  if (arr.length > 12) return only(cells, '最多 12 个数字。')
  if (arr.some((v, i) => i && v < arr[i - 1])) return only(cells, '数组要从小到大排好序。')
  if (!Number.isInteger(k) || k < 1 || k > arr.length) return only(cells, `k 要在 1 到 ${arr.length} 之间。`)
  const n = arr.length
  const { steps, snap } = makeRecorder(cells)
  let left = 0
  let right = n - k
  const V = (mid = null) => [{ name: 'k', value: k }, { name: 'x', value: x }, { name: 'left', value: left }, { name: 'right', value: right }, ...(mid !== null ? [{ name: 'mid', value: mid }] : [])]
  const S = (mid, o) => {
    const marks = {}
    for (let i = 0; i < n; i++) if (i < left || i > right + k - 1) marks[i] = 'drop'
    const pointers = [{ name: 'L', index: left }, { name: 'R', index: right }]
    if (mid !== null) pointers.push({ name: 'M', index: mid })
    snap({ marks: { ...marks, ...(o.marks ?? {}) }, pointers, window: win(left, right + k - 1), vars: V(mid), ...o, marks: { ...marks, ...(o.marks ?? {}) } })
  }
  S(null, { line: [3], speaker: 'K', say: `答案是连续的 ${k} 个数，只要找到它的起点。起点最小是 0，最大是 ${n} - ${k} = ${right}（再往右就放不下 ${k} 个数了）。小L 站 0，小R 站 ${right}，在起点的范围里二分。` })
  while (left < right) {
    const mid = Math.floor((left + right) / 2)
    const a = arr[mid]
    const b = arr[mid + k]
    const dl = x - a
    const dr = b - x
    if (dl > dr) {
      S(mid, { line: [4, 5, 6, 7], marks: { [mid]: 'conflict', [mid + k]: 'probe' }, speaker: 'L', say: `试起点 ${mid}：窗口是 arr[${mid}..${mid + k - 1}]。比较窗口左边外面的两头：左端 ${a} 离 x 的差 x - ${a} = ${dl}，右边下一个数 ${b} 的差 ${b} - x = ${dr}。${dl} > ${dr}，左端更远，窗口应该右移：left = ${mid + 1}。` })
      left = mid + 1
    } else {
      S(mid, { line: [4, 5, 6, 8, 9], marks: { [mid]: 'probe', [mid + k]: 'conflict' }, speaker: 'R', say: `试起点 ${mid}：窗口是 arr[${mid}..${mid + k - 1}]。左端 ${a} 的差 x - ${a} = ${dl}，右边下一个数 ${b} 的差 ${b} - x = ${dr}。${dl} 不大于 ${dr}，左端不比右边下一个更远，不用右移，起点在 ${mid} 或它左边：right = ${mid}。` })
      right = mid
    }
  }
  const out = arr.slice(left, left + k)
  const marks = {}
  for (let i = 0; i < n; i++) marks[i] = i >= left && i < left + k ? 'add' : 'drop'
  snap({ marks, pointers: [{ name: 'L', index: left }], window: win(left, left + k - 1), vars: V(), line: [10], speaker: 'N', mood: 'happy', say: `小L 和小R 合拢，起点就是 ${left}，取出 arr[${left}..${left + k - 1}]。答案 = [${out.join(',')}]。` })
  return steps
}
