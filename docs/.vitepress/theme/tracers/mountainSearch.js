// Leetcode 1095 · 山脉数组中查找目标值
// 故事：先找到山顶，再在上坡找一次，找不到才去下坡。
import { makeRecorder, only, win } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def findInMountainArray(self, target: int, mountain_arr: 'MountainArray') -> int:
        n = mountain_arr.length()
        lo, hi = 0, n - 1
        while lo < hi:
            mid = (lo + hi) // 2
            if mountain_arr.get(mid) < mountain_arr.get(mid + 1):
                lo = mid + 1
            else:
                hi = mid
        peak = lo
        for lo, hi, sign in ((0, peak, 1), (peak + 1, n - 1, -1)):
            while lo <= hi:
                mid = (lo + hi) // 2
                value = mountain_arr.get(mid)
                if value == target:
                    return mid
                if (value - target) * sign < 0:
                    lo = mid + 1
                else:
                    hi = mid - 1
        return -1
`

export function trace({ arr = [], target = 0 } = {}) {
  const n = arr.length
  const p = arr.indexOf(Math.max(...arr))
  const ok = n >= 3 && n <= 12 && p > 0 && p < n - 1 && arr.every((x, i) => !i || (i <= p ? x > arr[i - 1] : x < arr[i - 1]))
  if (!ok) return only(arr, T('arr 要先严格递增再严格递减，长度 3 到 12。', 'arr must strictly rise and then strictly fall, with length 3 to 12.'))
  const { steps, snap } = makeRecorder(arr)
  const S = (lo, hi, mid, o) => snap({ left: lo, right: hi, window: lo <= hi ? win(lo, hi) : null, marks: mid === null ? {} : { [mid]: 'probe' }, vars: [{ name: 'target', value: target }], ...o })
  let lo = 0
  let hi = n - 1
  S(lo, hi, null, { line: [3, 4], speaker: 'K', say: T('先用二分找山顶：看中间和它右边哪个高。', 'First binary search for the peak by comparing the middle with its right neighbor.') })
  while (lo < hi) {
    const mid = (lo + hi) >> 1
    const up = arr[mid] < arr[mid + 1]
    S(lo, hi, mid, { line: up ? [7, 8] : [7, 9, 10], speaker: 'K', say: up ? T(`${arr[mid]} < ${arr[mid + 1]}，还在上坡，山顶在右边。`, `${arr[mid]} < ${arr[mid + 1]}: still climbing, the peak is to the right.`) : T(`${arr[mid]} > ${arr[mid + 1]}，在下坡，山顶是它或在左边。`, `${arr[mid]} > ${arr[mid + 1]}: descending, the peak is here or to the left.`) })
    if (up) lo = mid + 1
    else hi = mid
  }
  const peak = lo
  S(peak, peak, peak, { line: 11, speaker: 'K', mood: 'happy', say: T(`山顶在下标 ${peak}。先搜左边上坡。`, `The peak is at index ${peak}. Search the rising side first.`) })
  for (const [a, b, sign] of [[0, peak, 1], [peak + 1, n - 1, -1]]) {
    lo = a
    hi = b
    while (lo <= hi) {
      const mid = (lo + hi) >> 1
      const v = arr[mid]
      if (v === target) {
        S(lo, hi, mid, { line: [16, 17], speaker: 'K', mood: 'happy', say: T(`${v} 就是目标。答案 = ${mid}。`, `${v} is the target. Answer = ${mid}.`) })
        return steps
      }
      const right = (v - target) * sign < 0
      S(lo, hi, mid, { line: right ? [18, 19] : [20, 21], speaker: 'K', say: T(`${sign > 0 ? '上坡' : '下坡'}里看到 ${v}，往${right ? '右' : '左'}找。`, `On the ${sign > 0 ? 'rising' : 'falling'} side we see ${v}; go ${right ? 'right' : 'left'}.`) })
      if (right) lo = mid + 1
      else hi = mid - 1
    }
  }
  S(peak, peak, null, { line: 22, speaker: 'K', mood: 'surprised', say: T('两边都没有。答案 = -1。', 'Neither side has it. Answer = -1.') })
  return steps
}
