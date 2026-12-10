// Leetcode 974 · 和可被 K 整除的子数组
// 故事：时钟。把每天的累计放到一个 k 点钟的圆盘上，只看「指针指在几点」（累计 % k）。
// 两天指在同一个点，它们之间那一段的和就刚好转了整数圈，能被 k 整除。
import { makeRecorder, only } from './_kit.js'

export const code = `class Solution:
    def subarraysDivByK(self, nums: List[int], k: int) -> int:
        pre_sum = 0
        ans = 0
        mod_count = {0: 1}
        for num in nums:
            pre_sum += num
            mod = pre_sum % k
            ans += mod_count.get(mod, 0)
            mod_count[mod] = mod_count.get(mod, 0) + 1
        return ans
`

export function trace({ nums = [], k = 1 } = {}) {
  const cells = nums.map(String)
  if (!nums.length) return only(cells, '请输入至少一个数字。')
  if (!(k >= 1)) return only(cells, 'k 至少是 1。')
  const { steps, snap } = makeRecorder(cells)
  const cnt = new Map([[0, 1]])
  const ends = new Map([[0, [-1]]])
  let pre = 0
  let ans = 0
  const V = () => [
    { name: 'pre_sum', value: pre },
    { name: 'ans', value: ans },
    { name: 'mod_count 钟点记录', kind: 'map', value: Object.fromEntries([...cnt].sort((a, b) => a[0] - b[0])) },
  ]
  snap({ line: [3, 4, 5], vars: V(), say: `准备：圆盘有 ${k} 个点。「0 点出现过 1 次」先记上，代表还没开始的那一天。` })
  const done = {}
  nums.forEach((x, i) => {
    pre += x
    const mod = ((pre % k) + k) % k
    const hit = cnt.get(mod) ?? 0
    ans += hit
    let say = `走到 ${x}，pre_sum = ${pre}，${pre} % ${k} = ${mod}，指针指在 ${mod} 点。`
    let win = null
    if (hit) {
      const js = ends.get(mod)
      win = [js[js.length - 1] + 1, i]
      say += `以前有 ${hit} 天也指在 ${mod} 点，所以多了 ${hit} 段能被 ${k} 整除的子数组，ans = ${ans}。`
    } else say += `以前没有哪天指在 ${mod} 点，这一步没有新子数组。`
    cnt.set(mod, hit + 1)
    ends.set(mod, [...(ends.get(mod) ?? []), i])
    snap({
      line: [6, 7, 8, 9, 10], vars: V(), right: i, window: win, marks: { ...done, [i]: hit ? 'add' : 'probe' },
      speaker: 'R', mood: hit ? 'happy' : 'calm', moodR: hit ? 'happy' : 'calm', say,
    })
    done[i] = 'drop'
  })
  snap({ line: 11, vars: V(), marks: done, say: `答案 = ${ans}。` })
  return steps
}
