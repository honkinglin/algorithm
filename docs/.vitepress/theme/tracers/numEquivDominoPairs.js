// Leetcode 1128 · 等价多米诺骨牌对的数量
// 故事：每张骨牌把两个数排成（小，大）当标签，[1,2] 和 [2,1] 是同一种。每来一张新牌，就和之前同标签的每一张配成一对。
import { makeRecorder, only } from './_kit.js'

export const code = `class Solution:
    def numEquivDominoPairs(self, dominoes: List[List[int]]) -> int:
        cache = {}
        count = 0
        for a, b in dominoes:
            key = (min(a, b), max(a, b))
            if key in cache:
                count += cache[key]
                cache[key] += 1
            else:
                cache[key] = 1
        return count
`

export function trace({ dominoes = [] } = {}) {
  const d = Array.isArray(dominoes)
    ? dominoes
    : String(dominoes).split(',').map((x) => x.trim()).filter(Boolean).map((x) => x.split('-').map(Number))
  if (!d.length || d.some((p) => p.length !== 2 || p.some((v) => Number.isNaN(v)))) return only([], '请输入形如 1-2,2-1,3-4 的骨牌（用逗号分隔）。')
  const cells = d.map(([a, b]) => `${a}|${b}`)
  const { steps, snap } = makeRecorder(cells)
  const cache = new Map()
  let count = 0
  const book = () => [...cache].map(([k, v]) => `${k}×${v}`)
  const S = ({ i = null, ...o }) =>
    snap({ right: i, vars: [{ name: '登记簿 cache', kind: 'set', value: book() }, { name: 'count', value: count }], ...o })

  S({ line: [3, 4], say: '准备：登记簿 cache 记着每种骨牌（标签）已经来过几张。标签 = （小的数，大的数），所以 [1,2] 和 [2,1] 是同一种。' })

  const marks = {}
  d.forEach(([a, b], i) => {
    const key = `${Math.min(a, b)},${Math.max(a, b)}`
    const n = cache.get(key) ?? 0
    const same = {}
    if (n) d.slice(0, i).forEach(([x, y], j) => { if (`${Math.min(x, y)},${Math.max(x, y)}` === key) same[j] = 'add' })
    count += n
    cache.set(key, n + 1)
    S({
      i, line: n ? [5, 6, 7, 8, 9] : [5, 6, 7, 11], marks: { ...marks, ...same, [i]: 'probe' }, speaker: 'R', mood: n ? 'happy' : 'calm', moodR: n ? 'happy' : 'calm',
      say: n
        ? `第 ${i} 张 [${a},${b}]，标签 (${key})。登记簿里已有 ${n} 张同样的，各和它配一对，count += ${n}，累计 ${count}。登记簿更新为 ${n + 1}。`
        : `第 ${i} 张 [${a},${b}]，标签 (${key})。之前没来过，没法配对。登记簿记 1。`,
    })
    marks[i] = 'drop'
  })

  S({ line: 12, marks, say: `全部看完，答案 = ${count}。` })
  return steps
}
