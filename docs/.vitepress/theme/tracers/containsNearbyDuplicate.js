// Leetcode 219 · 存在重复元素 II
// 故事：每个数都在找"最近 k 格以内有没有和自己一样的邻居"。
// 小R 一路往前；小本本 last 记着每个数最后一次出现的下标，小L 站在同一个数上一次出现的位置。
import { makeRecorder, only } from './_kit.js'

export const code = `class Solution:
    def containsNearbyDuplicate(self, nums: List[int], k: int) -> bool:
        last = {}
        for i, x in enumerate(nums):
            if x in last and i - last[x] <= k:
                return True
            last[x] = i
        return False
`

export function trace({ nums = [], k = 0 } = {}) {
  const cells = nums.map(String)
  if (!nums.length) return only(cells, '请输入至少一个数字。')
  const { steps, snap } = makeRecorder(cells)
  const last = new Map()
  const book = () => [...last].map(([x, i]) => `${x}→${i}`)

  const S = (o) => {
    const { i = null, j = null, ...rest } = o
    const pointers = []
    if (j !== null) pointers.push({ name: 'L', index: j, mood: rest.moodL })
    if (i !== null) pointers.push({ name: 'R', index: i, mood: rest.moodR })
    snap({
      pointers,
      vars: [{ name: 'k', value: k }, { name: 'last', kind: 'set', value: book() }],
      ...rest,
    })
  }

  S({ line: 3, say: `准备：小本本 last 记着每个数字最后一次出现的下标，一开始是空的。小R 往前走，看每个数在 ${k} 格以内有没有"同伴"。` })

  for (let i = 0; i < nums.length; i++) {
    const x = nums[i]
    const j = last.get(x)
    const lo = Math.max(0, i - k)
    const near = i - 1 >= lo ? [lo, i - 1] : null
    if (j === undefined) {
      last.set(x, i)
      S({
        i, line: [4, 5, 7], window: near, marks: { [i]: 'probe' }, speaker: 'R',
        say: `小R 走到第 ${i} 格「${x}」。小本本里没有「${x}」，之前没见过，登记：${x} → ${i}。`,
      })
      continue
    }
    const d = i - j
    if (d <= k) {
      S({
        i, j, line: [4, 5, 6], window: near, marks: { [i]: 'add', [j]: 'add' }, speaker: 'R', mood: 'happy', moodL: 'happy', moodR: 'happy',
        say: `小R 走到第 ${i} 格「${x}」。小本本里「${x}」上次在第 ${j} 格，距离 ${i} − ${j} = ${d}，不超过 k = ${k}。找到了，答案 = true。`,
      })
      return steps
    }
    last.set(x, i)
    S({
      i, j, line: [4, 5, 7], window: near, marks: { [i]: 'probe', [j]: 'drop' }, speaker: 'R', mood: 'surprised', moodR: 'surprised',
      say: `小R 走到第 ${i} 格「${x}」。「${x}」上次在第 ${j} 格，距离 ${d}，超过 k = ${k}，太远了不算。把记录更新成最新位置：${x} → ${i}。`,
    })
  }

  S({ line: 8, marks: {}, say: '走完了，没有任何一个数在 k 格以内找到同伴，答案 = false。' })
  return steps
}
