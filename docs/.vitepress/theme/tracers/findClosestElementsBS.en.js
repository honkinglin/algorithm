// (English narration)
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
  if (!arr.length) return only(cells, 'Enter at least one number.')
  if (arr.length > 12) return only(cells, 'At most 12 numbers.')
  if (arr.some((v, i) => i && v < arr[i - 1])) return only(cells, 'The array must be sorted in ascending order.')
  if (!Number.isInteger(k) || k < 1 || k > arr.length) return only(cells, `k must be between 1 and ${arr.length}.`)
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
  S(null, { line: [3], speaker: 'K', say: `The result is ${k} consecutive numbers, so we only need its start. The start is at least 0 and at most ${n} - ${k} = ${right} (further right there is no room for ${k} numbers). L stands at 0, R at ${right}: binary search over the start.` })
  while (left < right) {
    const mid = Math.floor((left + right) / 2)
    const a = arr[mid]
    const b = arr[mid + k]
    const dl = x - a
    const dr = b - x
    if (dl > dr) {
      S(mid, { line: [4, 5, 6, 7], marks: { [mid]: 'conflict', [mid + k]: 'probe' }, speaker: 'L', say: `Try start ${mid}: the window is arr[${mid}..${mid + k - 1}]. Compare the two numbers that differ: left end ${a} is x - ${a} = ${dl} from x, the next number on the right ${b} is ${b} - x = ${dr}. ${dl} > ${dr}, the left end is farther, so the window should move right: left = ${mid + 1}.` })
      left = mid + 1
    } else {
      S(mid, { line: [4, 5, 6, 8, 9], marks: { [mid]: 'probe', [mid + k]: 'conflict' }, speaker: 'R', say: `Try start ${mid}: the window is arr[${mid}..${mid + k - 1}]. Left end ${a}: x - ${a} = ${dl}; next number on the right ${b}: ${b} - x = ${dr}. ${dl} is not greater than ${dr}, the left end is no farther, so no need to move: the start is ${mid} or left of it, right = ${mid}.` })
      right = mid
    }
  }
  const out = arr.slice(left, left + k)
  const marks = {}
  for (let i = 0; i < n; i++) marks[i] = i >= left && i < left + k ? 'add' : 'drop'
  snap({ marks, pointers: [{ name: 'L', index: left }], window: win(left, left + k - 1), vars: V(), line: [10], speaker: 'N', mood: 'happy', say: `L and R meet, so the start is ${left}; take arr[${left}..${left + k - 1}]. Answer = [${out.join(',')}].` })
  return steps
}
