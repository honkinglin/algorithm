// Leetcode 1755 · 最接近目标值的子序列和
// 故事：太多了就分两半：两边各列出能凑的和，再从两头对着找最接近的一对。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def minAbsDifference(self, nums: List[int], goal: int) -> int:
        def sums(a):
            res = {0}
            for x in a:
                res |= {s + x for s in res}
            return sorted(res)
        half = len(nums) // 2
        left, right = sums(nums[:half]), sums(nums[half:])
        best = abs(goal)
        i, j = 0, len(right) - 1
        while i < len(left) and j >= 0:
            total = left[i] + right[j]
            best = min(best, abs(total - goal))
            if total < goal:
                i += 1
            elif total > goal:
                j -= 1
            else:
                break
        return best
`

export function trace({ nums = [], goal = 0 } = {}) {
  if (!nums.length || nums.length > 6) return only([], T('请输入 1 到 6 个整数。', 'Enter 1 to 6 integers.'))
  const sums = (a) => {
    let res = new Set([0])
    for (const x of a) res = new Set([...res, ...[...res].map((s) => s + x)])
    return [...res].sort((x, y) => x - y)
  }
  const half = Math.floor(nums.length / 2)
  const L = sums(nums.slice(0, half))
  const R = sums(nums.slice(half))
  const { steps, snap } = makeRecorder([])
  const w = Math.max(L.length, R.length)
  let best = Math.abs(goal)
  const S = (i, j, o) => snap({ cells: [], table: { cols: Array.from({ length: w }, (_, k) => k), rows: [['left', L, i], ['right', R, j]].map(([label, a, at]) => ({ label, cells: Array.from({ length: w }, (_, k) => (k < a.length ? String(a[k]) : '-')), marks: at === null || at < 0 || at >= a.length ? {} : { [at]: 'probe' } })) }, vars: [{ name: 'goal', value: goal }, { name: 'best', value: best }], ...o })
  S(null, null, { line: [8, 9, 10], speaker: 'K', say: T(`数组切成两半，left 和 right 是两半各自能凑出的和（已排序）。一个都不选时和是 0，所以 best 从 ${best} 开始。`, `Split in two; left and right are the sorted sums each half can make. Choosing nothing gives 0, so best starts at ${best}.`) })
  let i = 0
  let j = R.length - 1
  while (i < L.length && j >= 0) {
    const total = L[i] + R[j]
    best = Math.min(best, Math.abs(total - goal))
    S(i, j, { line: total < goal ? [13, 14, 15, 16] : total > goal ? [13, 14, 17, 18] : [13, 14, 20], speaker: 'K', say: total < goal ? T(`${L[i]} + ${R[j]} = ${total}，偏小，左边指针右移。`, `${L[i]} + ${R[j]} = ${total} is too small, so move the left pointer up.`) : total > goal ? T(`${L[i]} + ${R[j]} = ${total}，偏大，右边指针左移。`, `${L[i]} + ${R[j]} = ${total} is too big, so move the right pointer down.`) : T(`${L[i]} + ${R[j]} 正好等于目标。`, `${L[i]} + ${R[j]} hits the goal exactly.`) })
    if (total < goal) i++
    else if (total > goal) j--
    else break
  }
  S(null, null, { line: 21, speaker: 'K', mood: 'happy', say: T(`最小的差距。答案 = ${best}。`, `The smallest gap. Answer = ${best}.`) })
  return steps
}
