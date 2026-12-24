// Leetcode 1049 · 最后一块石头的重量 II
// 故事：把石头分成两堆互相撞：两堆越接近，剩下的越轻。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def lastStoneWeightII(self, stones: List[int]) -> int:
        total = sum(stones)
        sums = {0}
        for x in stones:
            sums |= {s + x for s in sums}
        return min(total - 2 * s for s in sums if 2 * s <= total)
`

export function trace({ stones = [] } = {}) {
  if (!stones.length || stones.length > 8 || stones.some((x) => x < 1 || x > 40)) return only(stones, T('请输入 1 到 8 块石头，重量 1 到 40。', 'Enter 1 to 8 stones weighing 1 to 40.'))
  const total = stones.reduce((a, b) => a + b, 0)
  const { steps, snap } = makeRecorder(stones)
  let sums = new Set([0])
  const show = () => { const s = [...sums].sort((a, b) => a - b); return s.length > 12 ? `${s.slice(0, 11).join(' ')} ...(${s.length})` : s.join(' ') }
  const S = (i, o) => snap({ right: i, vars: [{ name: 'total', value: total }, { name: 'sums', value: show() }], ...o })
  S(null, { line: [3, 4], speaker: 'K', say: T(`总重 ${total}。分成两堆相撞，剩下的是两堆之差。所以要找出一堆能凑出哪些重量。`, `The total is ${total}. Split into two piles that collide; what remains is their difference. So find every weight one pile can have.`) })
  stones.forEach((x, i) => {
    const before = sums.size
    sums = new Set([...sums, ...[...sums].map((s) => s + x)])
    S(i, { line: [5, 6], speaker: 'K', say: T(`石头 ${x}：可以放进这一堆，也可以不放。能凑出的重量从 ${before} 种变成 ${sums.size} 种。`, `Stone ${x}: put it in this pile or not. The reachable weights grow from ${before} to ${sums.size}.`) })
  })
  const half = Math.max(...[...sums].filter((s) => 2 * s <= total))
  const out = total - 2 * half
  S(null, { line: 7, speaker: 'K', mood: 'happy', say: T(`最接近一半的是 ${half}，另一堆 ${total - half}。答案 = ${out}。`, `The closest to half is ${half} against ${total - half}. Answer = ${out}.`) })
  return steps
}
