// Leetcode 560 · 和为 K 的子数组
// 故事：记账本。total 是「截至今天的累计消费」。要找某一段恰好花了 k，
// 就是翻翻小本本：之前有没有哪天的累计恰好是 total − k？有几天，就有几段。
import { makeRecorder, only } from './_kit.js'

export const code = `class Solution:
    def subarraySum(self, nums: List[int], k: int) -> int:
        total = 0
        count = 0
        prefix_map = {0: 1}
        for num in nums:
            total += num
            if total - k in prefix_map:
                count += prefix_map[total - k]
            prefix_map[total] = prefix_map.get(total, 0) + 1
        return count
`

export function trace({ nums = [], k = 0 } = {}) {
  const cells = nums.map(String)
  if (!nums.length) return only(cells, '请输入至少一个数字。')
  const { steps, snap } = makeRecorder(cells)
  const map = new Map([[0, 1]])
  const ends = new Map([[0, [-1]]])
  let total = 0
  let count = 0
  const V = () => [
    { name: 'total', value: total },
    { name: 'count', value: count },
    { name: 'prefix_map 小本本', kind: 'map', value: Object.fromEntries([...map].sort((a, b) => a[0] - b[0]).map(([x, c]) => [x, c])) },
  ]
  snap({ line: [3, 4, 5], vars: V(), say: `准备：目标 k = ${k}。小本本里先记一笔「累计 0 出现过 1 次」，代表还没花钱的那一天。` })
  const done = {}
  nums.forEach((x, i) => {
    total += x
    const need = total - k
    const hit = map.get(need) ?? 0
    count += hit
    let say = `走到 ${x}，累计 total = ${total}。要凑出 k = ${k}，得找以前累计 = ${total} − ${k} = ${need} 的日子。`
    const marks = { ...done, [i]: hit ? 'add' : 'probe' }
    let win = null
    if (hit) {
      const js = ends.get(need)
      const j = js[js.length - 1]
      win = [j + 1, i]
      say += `小本本里有 ${hit} 次，所以多了 ${hit} 段和为 ${k} 的子数组，count = ${count}。`
    } else {
      say += '小本本里没有，这一步没有新子数组。'
    }
    map.set(total, (map.get(total) ?? 0) + 1)
    ends.set(total, [...(ends.get(total) ?? []), i])
    say += `再把累计 ${total} 记进小本本。`
    snap({
      line: hit ? [6, 7, 8, 9, 10] : [6, 7, 8, 10], vars: V(), right: i, window: win, marks, speaker: 'R',
      mood: hit ? 'happy' : 'calm', moodR: hit ? 'happy' : 'calm', say,
    })
    done[i] = 'drop'
  })
  snap({ line: 11, vars: V(), marks: done, say: `答案 = ${count}。` })
  return steps
}
