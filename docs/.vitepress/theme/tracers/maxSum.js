// Leetcode 2815 · 数组中的最大数对和
// 故事：每个数按"最大的数位"分组（抽屉）。同一个抽屉里的才能配对。先排序，后来的一定更大，
// 所以每个抽屉只需要留"目前最大的那一个"。
import { makeRecorder, only } from './_kit.js'

export const code = `class Solution:
    def maxSum(self, nums: List[int]) -> int:
        nums.sort()
        cache = {}
        max_val = -1
        for i in range(len(nums)):
            num = nums[i]
            max_d = 0
            while num:
                max_d = max(max_d, num % 10)
                num //= 10
            if max_d in cache:
                max_val = max(max_val, nums[cache[max_d]] + nums[i])
            cache[max_d] = i
        return max_val
`

const maxDigit = (x) => Math.max(...String(x).split('').map(Number))

export function trace({ nums = [] } = {}) {
  if (!nums.length) return only([], '请输入至少一个数字。')
  const raw = nums.map(String)
  const a = [...nums].sort((x, y) => x - y)
  const cells = a.map(String)
  const { steps, snap } = makeRecorder(raw)
  const cache = new Map()
  let ans = -1
  const marks = {}
  const V = () => [
    { name: '抽屉 cache', kind: 'set', value: [...cache].map(([d, i]) => `最大数位${d} → ${a[i]}`) },
    { name: 'max_val', value: ans },
  ]

  snap({ line: 3, say: '准备：先排序。排好序后，同一个抽屉里后来的数一定比先来的大。' })
  snap({ cells, line: [4, 5], vars: V(), say: '排好序了。抽屉柜 cache 记着「每种最大数位 → 目前最大的那个数」。' })

  a.forEach((x, i) => {
    const d = maxDigit(x)
    const j = cache.get(d)
    let say = `${x} 的最大数位是 ${d}。`
    const extra = {}
    if (j !== undefined) {
      const s = a[j] + x
      const rec = s > ans
      ans = Math.max(ans, s)
      extra[j] = 'add'
      say += `抽屉「${d}」里已经有 ${a[j]}，配成一对：${a[j]} + ${x} = ${s}。` + (rec ? `刷新最大值 ${ans}。` : `没超过 ${ans}。`)
    } else {
      say += `抽屉「${d}」是空的，没人可配，先放进去。`
    }
    cache.set(d, i)
    say += `抽屉「${d}」现在留的是 ${x}。`
    marks[i] = 'drop'
    snap({
      cells, right: i, marks: { ...marks, ...extra, [i]: j !== undefined ? 'add' : 'probe' },
      line: j !== undefined ? [6, 7, 8, 9, 10, 11, 12, 13, 14] : [6, 7, 8, 9, 10, 11, 14], vars: V(),
      speaker: 'R', mood: j !== undefined ? 'happy' : 'calm', moodR: j !== undefined ? 'happy' : 'calm', say,
    })
  })

  snap({ cells, line: 15, marks, vars: V(), say: ans === -1 ? '没有任何两个数的最大数位相同，答案 = -1。' : `最大的数对和是 ${ans}，答案 = ${ans}。` })
  return steps
}
