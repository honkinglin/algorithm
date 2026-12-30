// Leetcode 646 · 最长数对链
// 故事：按结束时间排队，能接上就接，结束得越早越好。
import { makeRecorder, only } from './_kit.js'
import { toGrid } from './_cells.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def findLongestChain(self, pairs: List[List[int]]) -> int:
        pairs.sort(key=lambda p: p[1])
        end = -inf
        length = 0
        for a, b in pairs:
            if a > end:
                end = b
                length += 1
        return length
`

export function trace({ pairs = '' } = {}) {
  const p = toGrid(pairs)
  if (!p.length || p.length > 7 || p.some((x) => x.length !== 2 || x[0] >= x[1])) return only([], T('请输入 1 到 7 个数对，如 1,2;2,3（左小于右）。', 'Enter 1 to 7 pairs such as 1,2;2,3 (left below right).'))
  p.sort((x, y) => x[1] - y[1])
  const cells = p.map(([a, b]) => `[${a},${b}]`)
  const { steps, snap } = makeRecorder(cells)
  let end = -Infinity
  let length = 0
  const marks = {}
  const S = (o) => snap({ cells, marks: { ...marks }, vars: [{ name: 'end', value: end === -Infinity ? '-∞' : end }, { name: 'length', value: length }], ...o })
  S({ line: 3, speaker: 'K', say: T('[a,b] 后面能接 [c,d] 要求 b < c。按 b 从小到大排。', '[c,d] may follow [a,b] only if b < c. Sort by the second value.') })
  p.forEach(([a, b], i) => {
    const prev = end === -Infinity ? '-∞' : end
    if (a > end) {
      end = b
      length++
      marks[i] = 'add'
      S({ line: [7, 8, 9], speaker: 'K', mood: 'happy', say: T(`${a} 大于 ${prev}，接上 [${a},${b}]，链长 ${length}。`, `${a} is above ${prev}: append [${a},${b}], length ${length}.`) })
    } else {
      marks[i] = 'drop'
      S({ line: 7, speaker: 'K', say: T(`${a} 不大于 ${prev}，接不上，跳过。`, `${a} is not above ${prev}: skip.`) })
    }
  })
  S({ line: 10, speaker: 'K', mood: 'happy', say: T(`最长的链。答案 = ${length}。`, `The longest chain. Answer = ${length}.`) })
  return steps
}
