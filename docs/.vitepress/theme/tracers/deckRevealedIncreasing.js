// Leetcode 950 · 按递增顺序显示卡牌
// 故事：倒着想。「翻一张、移一张到底」会让翻开的位置隔一个跳一个。
// 队列里存的是牌堆的位置（下标）：队首的位置给当前最小的牌，然后把下一个位置挪到队尾。
import { makeRecorder, only } from './_kit.js'
import { K } from './_stack.js'

export const code = `class Solution:
    def deckRevealedIncreasing(self, deck: List[int]) -> List[int]:
        n = len(deck)
        deck.sort()
        index_queue = [i for i in range(n)]
        result = [0] * n
        for card in deck:
            i = index_queue.pop(0)
            result[i] = card
            if index_queue:
                index_queue.append(index_queue.pop(0))
        return result
`

export function trace({ deck = [] } = {}) {
  if (!deck.length) return only([], '请输入至少一张牌，例如 17,13,11,2,3,5,7。')
  if (deck.length > 8) return only(deck.map(String), '最多 8 张牌。')
  if (new Set(deck).size !== deck.length) return only(deck.map(String), '每张牌上的数字都不相同。')
  const n = deck.length
  const sorted = [...deck].sort((a, b) => a - b)
  const result = Array(n).fill('?')
  const { steps, snap } = makeRecorder([...result])
  const q = Array.from({ length: n }, (_, i) => i)
  const Q = (marks = {}) => ({ type: 'queue', items: [...q], marks, label: 'index_queue' })
  const cellsNow = () => [...result]
  const S = (o) => snap({ cells: cellsNow(), pointers: [], vars: [{ name: 'index_queue', value: `[${q.join(' ')}]` }, { name: 'result', value: `[${result.join(',')}]` }], ...o })
  S({ marks: {}, stack: Q(), line: [3, 4, 5, 6], speaker: 'K', say: `先把牌从小到大排好：[${sorted.join(',')}]。再想象一排空位（下标 0 到 ${n - 1}），队列里放着这些位置：队首的位置，就是下一次被翻开的位置。` })
  for (let c = 0; c < n; c++) {
    const i = q.shift()
    result[i] = sorted[c]
    S({ marks: { [i]: 'add' }, stack: { type: 'queue', items: [i, ...q], marks: { 0: 'probe' }, label: 'index_queue' }, line: [7, 8, 9], speaker: 'K', mood: 'happy', say: `现在翻开的是最小的牌 ${sorted[c]}：它应该放在队首的位置 ${i}。位置 ${i} 出队。` })
    if (q.length) {
      const nxt = q.shift()
      S({ marks: { [i]: 'add' }, stack: { type: 'queue', items: [nxt, ...q], marks: { 0: 'probe' }, label: 'index_queue' }, line: [10, 11], speaker: 'K', mood: 'surprised', say: `按规则，翻完一张后，下一张牌要挪到底部：位置 ${nxt} 从队首移到队尾，这一轮不翻它。` })
      q.push(nxt)
    }
  }
  S({ marks: {}, stack: Q(), line: 12, speaker: 'K', mood: 'happy', say: `所有位置都填好了。从牌堆顶开始依次是：答案 = [${result.join(',')}]。` })
  return steps
}
