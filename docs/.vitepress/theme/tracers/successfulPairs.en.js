// (English narration)
import { makeRecorder, only } from './_kit.js'
import { view } from './_bs.js'
const checkSorted = (nums, max = 12) => (nums.length > max ? `At most ${max} numbers.` : nums.some((v, i) => i && v < nums[i - 1]) ? 'The array must be sorted in ascending order (binary search needs it).' : null)

export const code = `class Solution:
    def successfulPairs(self, spells: List[int], potions: List[int], success: int) -> List[int]:
        def lower_bound(nums, target, factor):
            left, right = 0, len(nums) - 1
            while left <= right:
                mid = (left + right) // 2
                if nums[mid] * factor < target:
                    left = mid + 1
                else:
                    right = mid - 1
            return left

        potions.sort()
        n = len(potions)
        res = []
        for spell in spells:
            idx = lower_bound(potions, success, spell)
            res.append(n - idx)
        return res
`

export function trace({ spells = [], potions = [], success = 1 } = {}) {
  const raw = potions.map(String)
  if (!spells.length || !potions.length) return only(raw, 'Spells and potions each need at least one number.')
  if (spells.length > 4 || potions.length > 8) return only(raw, 'At most 4 spells and 8 potions.')
  if (spells.some((v) => v <= 0) || potions.some((v) => v <= 0)) return only(raw, 'Spell and potion strengths must be positive integers.')
  const sorted = [...potions].sort((a, b) => a - b)
  const cells = sorted.map(String)
  const n = sorted.length
  const { steps, snap } = makeRecorder(cells)
  const res = []
  let left = 0
  let right = n - 1
  const V = (spell, mid = null) => [
    { name: 'spell', value: spell }, { name: 'left', value: left }, { name: 'right', value: right },
    ...(mid !== null ? [{ name: 'mid', value: mid }] : []), { name: 'res', value: `[${res.join(',')}]` },
  ]

  snap({ cells: raw, line: 13, speaker: 'N', vars: [{ name: 'success', value: success }], say: `Potion strengths are [${potions.join(',')}]. We only count how many are strong enough, order does not matter, so sort them from weak to strong. Success means spell × potion ≥ ${success}.` })
  snap({ line: 14, speaker: 'N', vars: [{ name: 'success', value: success }, { name: 'n', value: n }], say: `Sorted: [${sorted.join(',')}]. Potions get stronger to the right: once one is strong enough, all to its right are too. So for each spell just find the first strong enough potion and count from it to the end.` })

  for (const spell of spells) {
    left = 0
    right = n - 1
    snap({ left, right, ...view(n, left, right), vars: V(spell), line: [16, 17, 4], speaker: 'N', say: `Now spell ${spell}: find the first potion with ${spell} × potion ≥ ${success}.` })
    while (left <= right) {
      const mid = Math.floor((left + right) / 2)
      const v = view(n, left, right, mid)
      v.marks[mid] = 'probe'
      const prod = sorted[mid] * spell
      if (prod < success) {
        snap({ left, right, ...v, vars: V(spell, mid), line: [5, 6, 7, 8], speaker: 'L', say: `Open index ${mid}: ${spell} × ${sorted[mid]} = ${prod}, below ${success}, too weak. A stronger potion is to the right: left = ${mid + 1}.` })
        left = mid + 1
      } else {
        snap({ left, right, ...v, vars: V(spell, mid), line: [5, 6, 7, 9, 10], speaker: 'R', say: `Open index ${mid}: ${spell} × ${sorted[mid]} = ${prod}, enough (≥ ${success}). It may be the first one, or that is further left: right = ${mid - 1}.` })
        right = mid - 1
      }
    }
    res.push(n - left)
    const m = {}
    for (let i = 0; i < n; i++) m[i] = i < left ? 'drop' : 'add'
    snap({ left: Math.min(left, n), right: null, marks: m, vars: V(spell), line: [5, 11, 17, 18], speaker: 'N', mood: 'happy', say: `L stops at index ${left}: this potion and all to its right are strong enough, ${n} - ${left} = ${n - left} of them. Append ${n - left} to res.` })
  }
  snap({ line: 19, vars: [{ name: 'res', value: `[${res.join(',')}]` }], speaker: 'N', mood: 'happy', say: `All spells are matched. Answer = [${res.join(',')}].` })
  return steps
}
