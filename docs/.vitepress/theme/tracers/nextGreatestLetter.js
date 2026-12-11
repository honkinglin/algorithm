// Leetcode 744 · 寻找比目标字母大的最小字母
// 故事：圆桌点名。找「第一个比 target 大的字母」，大家都不比它大就绕回第一个。
import { makeRecorder, only } from './_kit.js'
import { view, checkSorted } from './_bs.js'

export const code = `class Solution:
    def nextGreatestLetter(self, letters: List[str], target: str) -> str:
        left, right = 0, len(letters) - 1
        while left <= right:
            mid = (left + right) // 2
            if letters[mid] <= target:
                left = mid + 1
            else:
                right = mid - 1
        return letters[left % len(letters)]
`

export function trace({ letters = [], target = '' } = {}) {
  const ls = Array.isArray(letters) ? letters : [...String(letters).toLowerCase().replace(/[^a-z]/g, '')]
  const t = String(target).toLowerCase().replace(/[^a-z]/g, '')[0]
  if (!ls.length) return only([], '请输入至少一个小写字母，例如 cfj。')
  if (!t) return only(ls, 'target 请填一个小写字母。')
  const bad = checkSorted(ls.map((c) => c.charCodeAt(0)))
  if (bad) return only(ls, bad.replace('数组要从小到大排好序', '字母要按字母表顺序排好'))
  const n = ls.length
  const { steps, snap } = makeRecorder(ls)
  let left = 0
  let right = n - 1
  const V = (mid = null) => [{ name: 'target', value: t }, { name: 'left', value: left }, { name: 'right', value: right }, ...(mid !== null ? [{ name: 'mid', value: mid }] : [])]
  const S = (o) => snap({ ...view(n, left, right, o.mid ?? null), vars: V(o.mid ?? null), ...o })

  S({ line: 3, say: `准备：找第一个比 ${t} 大的字母。小L在最左边，小R在最右边。` })
  while (left <= right) {
    const mid = Math.floor((left + right) / 2)
    const v0 = view(n, left, right, mid)
    v0.marks[mid] = 'probe'
    if (ls[mid] <= t) {
      S({
        line: [4, 5, 6, 7], mid, marks: v0.marks, speaker: 'L',
        say: `翻开下标 ${mid}：${ls[mid]}，不比 ${t} 大（相等也不算）。它和它左边都不是答案：left = ${mid + 1}。`,
      })
      left = mid + 1
    } else {
      S({
        line: [4, 5, 6, 8, 9], mid, marks: v0.marks, speaker: 'R',
        say: `翻开下标 ${mid}：${ls[mid]}，比 ${t} 大。它可能是答案，但左边也许还有更小的：right = ${mid - 1}。`,
      })
      right = mid - 1
    }
  }
  const idx = left % n
  S({
    line: 10, marks: { [idx]: 'add' }, window: null, speaker: 'N', mood: 'happy',
    say: left === n
      ? `区间空了，left = ${left}，越过了末尾：没有字母比 ${t} 大，绕回开头，取下标 0。答案 = ${ls[0]}。`
      : `区间空了，left = ${left}，第一个比 ${t} 大的字母就在这里。答案 = ${ls[idx]}。`,
  })
  return steps
}
