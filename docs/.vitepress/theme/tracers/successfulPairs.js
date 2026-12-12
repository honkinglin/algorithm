// Leetcode 2300 · 咒语和药水的成功对数
// 故事：药水按能量排好队。每个咒语只要找到「第一瓶够强的药水」，它右边的药水都够强。
import { makeRecorder, only } from './_kit.js'
import { view, checkSorted } from './_bs.js'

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
  if (!spells.length || !potions.length) return only(raw, '咒语和药水都至少要有一个数字。')
  if (spells.length > 4 || potions.length > 8) return only(raw, '咒语最多 4 个，药水最多 8 个。')
  if (spells.some((v) => v <= 0) || potions.some((v) => v <= 0)) return only(raw, '咒语和药水的能量都要是正整数。')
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

  snap({ cells: raw, line: 13, speaker: 'N', vars: [{ name: 'success', value: success }], say: `药水的能量是 [${potions.join(',')}]。只数「有多少瓶够强」，不在乎顺序，所以可以先按能量从小到大排好。成功的条件：咒语 × 药水 ≥ ${success}。` })
  snap({ line: 14, speaker: 'N', vars: [{ name: 'success', value: success }, { name: 'n', value: n }], say: `排好了：[${sorted.join(',')}]。药水越靠右越强：一旦某瓶够强，它右边的全都够强。所以每个咒语只要找到第一瓶够强的，数出它右边（含它）有几瓶。` })

  for (const spell of spells) {
    left = 0
    right = n - 1
    snap({ left, right, ...view(n, left, right), vars: V(spell), line: [16, 17, 4], speaker: 'N', say: `轮到咒语 ${spell}：找第一瓶满足 ${spell} × 药水 ≥ ${success} 的药水。` })
    while (left <= right) {
      const mid = Math.floor((left + right) / 2)
      const v = view(n, left, right, mid)
      v.marks[mid] = 'probe'
      const prod = sorted[mid] * spell
      if (prod < success) {
        snap({ left, right, ...v, vars: V(spell, mid), line: [5, 6, 7, 8], speaker: 'L', say: `翻开下标 ${mid}：${spell} × ${sorted[mid]} = ${prod}，小于 ${success}，不够强。要更强的药水，往右找：left = ${mid + 1}。` })
        left = mid + 1
      } else {
        snap({ left, right, ...v, vars: V(spell, mid), line: [5, 6, 7, 9, 10], speaker: 'R', say: `翻开下标 ${mid}：${spell} × ${sorted[mid]} = ${prod}，够了（≥ ${success}）。它可能就是第一瓶，也可能更靠左：right = ${mid - 1}。` })
        right = mid - 1
      }
    }
    res.push(n - left)
    const m = {}
    for (let i = 0; i < n; i++) m[i] = i < left ? 'drop' : 'add'
    snap({ left: Math.min(left, n), right: null, marks: m, vars: V(spell), line: [5, 11, 17, 18], speaker: 'N', mood: 'happy', say: `小L停在下标 ${left}：它和右边的药水都够强，共 ${n} - ${left} = ${n - left} 瓶。res 追加 ${n - left}。` })
  }
  snap({ line: 19, vars: [{ name: 'res', value: `[${res.join(',')}]` }], speaker: 'N', mood: 'happy', say: `所有咒语都配完了。答案 = [${res.join(',')}]。` })
  return steps
}
