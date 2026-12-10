// Leetcode 930 · 和相同的二元子数组
// 故事：数组里只有 0 和 1，像一串「硬币」。pre_sum 是到今天为止攒了几枚 1。
// 要找恰好 goal 枚的一段，就翻小本本：以前有几天攒的是 pre_sum − goal？
import { makeRecorder, only } from './_kit.js'

export const code = `class Solution:
    def numSubarraysWithSum(self, nums: List[int], goal: int) -> int:
        pre_sum = 0
        count = 0
        freq = {0: 1}
        for num in nums:
            pre_sum += num
            count += freq.get(pre_sum - goal, 0)
            freq[pre_sum] = freq.get(pre_sum, 0) + 1
        return count
`

export function trace({ nums = [], goal = 0 } = {}) {
  const cells = nums.map(String)
  if (!nums.length) return only(cells, '请输入至少一个数字（0 或 1）。')
  const { steps, snap } = makeRecorder(cells)
  const freq = new Map([[0, 1]])
  const ends = new Map([[0, [-1]]])
  let pre = 0
  let count = 0
  const V = () => [
    { name: 'pre_sum', value: pre },
    { name: 'count', value: count },
    { name: 'freq 小本本', kind: 'map', value: Object.fromEntries([...freq].sort((a, b) => a[0] - b[0])) },
  ]
  snap({ line: [3, 4, 5], vars: V(), say: `准备：目标 goal = ${goal}。小本本先记一笔「攒了 0 枚出现过 1 次」（还没开始的那一天）。` })
  const done = {}
  nums.forEach((x, i) => {
    pre += x
    const need = pre - goal
    const hit = freq.get(need) ?? 0
    count += hit
    let say = `走到 ${x}，pre_sum = ${pre}。要凑出 ${goal} 枚，得找以前攒了 ${pre} − ${goal} = ${need} 枚的日子。`
    let win = null
    if (hit) {
      const js = ends.get(need)
      win = [js[js.length - 1] + 1, i]
      say += `小本本里有 ${hit} 次，count 加 ${hit}，变成 ${count}。`
    } else say += '小本本里没有，这一步没有新子数组。'
    freq.set(pre, (freq.get(pre) ?? 0) + 1)
    ends.set(pre, [...(ends.get(pre) ?? []), i])
    say += `再把 ${pre} 记进小本本。`
    snap({
      line: [6, 7, 8, 9], vars: V(), right: i, window: win, marks: { ...done, [i]: hit ? 'add' : 'probe' },
      speaker: 'R', mood: hit ? 'happy' : 'calm', moodR: hit ? 'happy' : 'calm', say,
    })
    done[i] = 'drop'
  })
  snap({ line: 10, vars: V(), marks: done, say: `答案 = ${count}。` })
  return steps
}
