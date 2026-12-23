// (English narration)
import { makeRecorder, win, only } from './_kit.js'

export const code = `class Solution:
    def threeSumClosest(self, nums: List[int], target: int) -> int:
        nums.sort()
        n = len(nums)
        ans = nums[0] + nums[1] + nums[2]
        for i in range(n - 2):
            j, k = i + 1, n - 1
            while j < k:
                s = nums[i] + nums[j] + nums[k]
                if abs(s - target) < abs(ans - target):
                    ans = s
                if s < target:
                    j += 1
                elif s > target:
                    k -= 1
                else:
                    return target
        return ans
`

const p = (v) => (v < 0 ? `(${v})` : `${v}`)

export function trace({ nums = [], target = 0 } = {}) {
  const raw = nums.map(String)
  if (nums.length < 3) return only(raw, 'At least three numbers are needed.')
  const a = [...nums].sort((x, y) => x - y)
  const cells = a.map(String)
  const n = a.length
  const { steps, snap } = makeRecorder(raw)
  let ans = a[0] + a[1] + a[2]
  let bestAt = [0, 1, 2]

  function S({ i = null, j = null, k = null, s = null, mood = 'calm', marks = {}, ...rest }) {
    const pointers = []
    if (i !== null) pointers.push({ name: 'K', index: i })
    if (j !== null) pointers.push({ name: 'L', index: j, mood })
    if (k !== null) pointers.push({ name: 'R', index: k, mood })
    const m = {}
    for (const x of bestAt) m[x] = 'ext'
    for (let x = 0; x < (i ?? 0); x++) m[x] = 'drop'
    if (i !== null) m[i] = 'add'
    const vars = [{ name: 'target', value: target }]
    if (s !== null) vars.push({ name: 's', value: s })
    vars.push({ name: 'ans', value: `${ans} (off by ${Math.abs(ans - target)})` })
    snap({ cells, pointers, marks: { ...m, ...marks }, vars, ...rest })
  }

  snap({
    cells: raw, line: 3,
    vars: [{ name: 'target', value: target }],
    say: 'First sort the numbers, so we can tell whether a sum is too big or too small.',
  })
  S({
    line: [4, 5],
    say: `Sorted. Take the sum of the three leftmost numbers, ${ans}, as the current record (the three circled in green); the target is ${target}. Then pick captain K one by one while L and R close in.`,
  })

  for (let i = 0; i < n - 2; i++) {
    let j = i + 1
    let k = n - 1
    while (j < k) {
      const s = a[i] + a[j] + a[k]
      const d = Math.abs(s - target)
      const old = ans
      const better = d < Math.abs(ans - target)
      if (better) {
        ans = s
        bestAt = [i, j, k]
      }
      const expr = `${p(a[i])} + ${p(a[j])} + ${p(a[k])} = ${s}, ${d} away from ${target}.`
      const rec = better ? `Closer than the old record ${old} (off by ${Math.abs(old - target)}), update it 🎉.` : `Not closer than the record ${ans}.`
      if (s === target) {
        S({
          i, j, k, s, line: [8, 9, 10, 11, 15, 16], window: win(j, k), marks: { [i]: 'add', [j]: 'add', [k]: 'add' },
          speaker: 'K', mood: 'happy',
          say: `${expr}It equals the target exactly, nothing can be closer, so stop here. Answer = ${target}.`,
        })
        return steps
      }
      const small = s < target
      S({
        i, j, k, s, line: [8, 9, 10, ...(better ? [11] : []), ...(small ? [12, 13] : [14, 15])],
        window: win(j, k), marks: { [small ? j : k]: 'conflict' },
        speaker: small ? 'L' : 'R', mood: better ? 'happy' : 'calm',
        say: `${expr}${rec}` + (small ? 'The sum is below the target, so L steps right to make it bigger.' : 'The sum is above the target, so R steps left to make it smaller.'),
      })
      if (small) j++
      else k--
    }
  }

  S({ line: 17, marks: {}, say: `Every captain has been tried. The three-number sum closest to ${target} is ${ans}. Answer = ${ans}.` })
  return steps
}
