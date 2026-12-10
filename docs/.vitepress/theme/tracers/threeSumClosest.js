// Leetcode 16 · 最接近的三数之和
// 故事：和三数之和一样，排好队、固定队长 K、小L 小R 夹逼；
// 区别是不要求"正好等于"，而是随时记住离 target 最近的那个和。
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
  if (nums.length < 3) return only(raw, '至少要有三个数字。')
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
    vars.push({ name: 'ans', value: `${ans}（差 ${Math.abs(ans - target)}）` })
    snap({ cells, pointers, marks: { ...m, ...marks }, vars, ...rest })
  }

  snap({
    cells: raw, line: 3,
    vars: [{ name: 'target', value: target }],
    say: '先把数字从小到大排好队，方便判断"和太大还是太小"。',
  })
  S({
    line: [4, 5],
    say: `排好了。先拿最左边三个数的和 ${ans} 当作"最近纪录"（绿色虚线圈出的三个），目标是 ${target}。接下来依次选队长 K，小L、小R 夹逼。`,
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
      const expr = `${p(a[i])} + ${p(a[j])} + ${p(a[k])} = ${s}，离 ${target} 差 ${d}。`
      const rec = better ? `比旧纪录 ${old}（差 ${Math.abs(old - target)}）更近，刷新 🎉。` : `没比纪录 ${ans} 更近。`
      if (s === target) {
        S({
          i, j, k, s, line: [8, 9, 10, 11, 15, 16], window: win(j, k), marks: { [i]: 'add', [j]: 'add', [k]: 'add' },
          speaker: 'K', mood: 'happy',
          say: `${expr}刚好等于 target，不可能有更近的了，直接收工，答案 = ${target}。`,
        })
        return steps
      }
      const small = s < target
      S({
        i, j, k, s, line: [8, 9, 10, ...(better ? [11] : []), ...(small ? [12, 13] : [14, 15])],
        window: win(j, k), marks: { [small ? j : k]: 'conflict' },
        speaker: small ? 'L' : 'R', mood: better ? 'happy' : 'calm',
        say: `${expr}${rec}` + (small ? '和比 target 小，小L 往右走，让和变大。' : '和比 target 大，小R 往左走，让和变小。'),
      })
      if (small) j++
      else k--
    }
  }

  S({ line: 17, marks: {}, say: `所有队长都试过了，最接近 ${target} 的三数之和是 ${ans}，答案 = ${ans}。` })
  return steps
}
