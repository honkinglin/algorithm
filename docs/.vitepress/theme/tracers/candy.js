// Leetcode 135 · 分发糖果
// 故事：发糖排队：先从左往右照顾「比左边高」，再从右往左照顾「比右边高」。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def candy(self, ratings: List[int]) -> int:
        n = len(ratings)
        give = [1] * n
        for i in range(1, n):
            if ratings[i] > ratings[i - 1]:
                give[i] = give[i - 1] + 1
        for i in range(n - 2, -1, -1):
            if ratings[i] > ratings[i + 1]:
                give[i] = max(give[i], give[i + 1] + 1)
        return sum(give)
`

export function trace({ ratings = [] } = {}) {
  const a = [...ratings]
  const n = a.length
  if (!n || n > 10) return only([], T('请输入 1 到 10 个评分。', 'Enter 1 to 10 ratings.'))
  const { steps, snap } = makeRecorder([])
  const give = Array(n).fill(1)
  const S = (i, j, o) => {
    const marks = {}
    if (i !== null) marks[i] = 'probe'
    if (j !== null) marks[j] = 'warn'
    snap({ cells: [], table: { cols: a.map((_, k) => k), rows: [{ label: T('评分', 'rating'), cells: a.map(String), marks }, { label: T('糖果', 'candy'), cells: give.map(String), marks }] }, ...o })
  }
  S(null, null, { line: [3, 4], speaker: 'K', say: T('每个孩子先发 1 颗。规则：评分比邻居高的，糖要比那个邻居多。', 'Every child starts with 1 candy. Rule: a child rated higher than a neighbour must get more than that neighbour.') })
  for (let i = 1; i < n; i++) {
    const up = a[i] > a[i - 1]
    if (up) give[i] = give[i - 1] + 1
    S(i, i - 1, { line: up ? [6, 7] : [5, 6], speaker: 'K', mood: up ? 'happy' : 'calm', say: up ? T(`从左往右：${a[i]} 比左边 ${a[i - 1]} 高，发 ${give[i]} 颗。`, `Left to right: ${a[i]} beats the left neighbour ${a[i - 1]}, so give ${give[i]}.`) : T(`从左往右：${a[i]} 不比左边 ${a[i - 1]} 高，暂时保持 ${give[i]} 颗。`, `Left to right: ${a[i]} does not beat the left neighbour ${a[i - 1]}, keep ${give[i]}.`) })
  }
  for (let i = n - 2; i >= 0; i--) {
    const up = a[i] > a[i + 1]
    const old = give[i]
    if (up) give[i] = Math.max(give[i], give[i + 1] + 1)
    S(i, i + 1, { line: up ? [9, 10] : [8, 9], speaker: 'K', mood: give[i] > old ? 'happy' : 'calm', say: !up ? T(`从右往左：${a[i]} 不比右边 ${a[i + 1]} 高，不变。`, `Right to left: ${a[i]} does not beat the right neighbour ${a[i + 1]}, no change.`) : give[i] > old ? T(`从右往左：${a[i]} 比右边高，要比右边多，加到 ${give[i]} 颗。`, `Right to left: ${a[i]} beats the right neighbour, so raise it to ${give[i]}.`) : T(`从右往左：${a[i]} 比右边高，但手里的 ${old} 颗已经够多了。`, `Right to left: ${a[i]} beats the right neighbour, but ${old} is already enough.`) })
  }
  const total = give.reduce((x, y) => x + y, 0)
  S(null, null, { line: 11, speaker: 'K', mood: 'happy', say: T(`两边的要求都满足了，加起来一共 ${total} 颗。答案 = ${total}。`, `Both directions are satisfied, ${total} candies in total. Answer = ${total}.`) })
  return steps
}
