// (English narration)
import { makeRecorder, only } from './_kit.js'
import { view } from './_bs.js'
const checkSorted = (nums, max = 12) => (nums.length > max ? `At most ${max} numbers.` : nums.some((v, i) => i && v < nums[i - 1]) ? 'The array must be sorted in ascending order (binary search needs it).' : null)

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
  if (!ls.length) return only([], 'Enter at least one lowercase letter, e.g. cfj.')
  if (!t) return only(ls, 'target must be one lowercase letter.')
  const bad = checkSorted(ls.map((c) => c.charCodeAt(0)))
  if (bad) return only(ls, bad.replace('The array must be sorted ascending', 'Letters must be in alphabetical order'))
  const n = ls.length
  const { steps, snap } = makeRecorder(ls)
  let left = 0
  let right = n - 1
  const V = (mid = null) => [{ name: 'target', value: t }, { name: 'left', value: left }, { name: 'right', value: right }, ...(mid !== null ? [{ name: 'mid', value: mid }] : [])]
  const S = (o) => snap({ ...view(n, left, right, o.mid ?? null), vars: V(o.mid ?? null), ...o })

  S({ line: 3, say: `Setup: find the first letter greater than ${t}. L is at the far left, R at the far right.` })
  while (left <= right) {
    const mid = Math.floor((left + right) / 2)
    const v0 = view(n, left, right, mid)
    v0.marks[mid] = 'probe'
    if (ls[mid] <= t) {
      S({
        line: [4, 5, 6, 7], mid, marks: v0.marks, speaker: 'L',
        say: `Open index ${mid}: ${ls[mid]}, not greater than ${t} (equal does not count). Neither it nor anything to its left works: left = ${mid + 1}.`,
      })
      left = mid + 1
    } else {
      S({
        line: [4, 5, 6, 8, 9], mid, marks: v0.marks, speaker: 'R',
        say: `Open index ${mid}: ${ls[mid]}, greater than ${t}. It may be the one, but there might be a smaller one to the left: right = ${mid - 1}.`,
      })
      right = mid - 1
    }
  }
  const idx = left % n
  S({
    line: 10, marks: { [idx]: 'add' }, window: null, speaker: 'N', mood: 'happy',
    say: left === n
      ? `The range is empty, left = ${left}, past the end: no letter is greater than ${t}, wrap around to index 0. Answer = ${ls[0]}.`
      : `The range is empty, left = ${left}: the first letter greater than ${t} is right here. Answer = ${ls[idx]}.`,
  })
  return steps
}
