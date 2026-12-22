// Leetcode 950 · Reveal Cards In Increasing Order (English narration)
// Story: think backwards. "Reveal one, move one to the bottom" makes revealed positions skip every other one.
// The queue holds positions in the deck: the front position gets the current smallest card, then the next position moves to the back.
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
  if (!deck.length) return only([], 'Please enter at least one card, e.g. 17,13,11,2,3,5,7.')
  if (deck.length > 8) return only(deck.map(String), 'At most 8 cards.')
  if (new Set(deck).size !== deck.length) return only(deck.map(String), 'Every card must have a different number.')
  const n = deck.length
  const sorted = [...deck].sort((a, b) => a - b)
  const result = Array(n).fill('?')
  const { steps, snap } = makeRecorder([...result])
  const q = Array.from({ length: n }, (_, i) => i)
  const Q = (marks = {}) => ({ type: 'queue', items: [...q], marks, label: 'index_queue' })
  const cellsNow = () => [...result]
  const S = (o) => snap({ cells: cellsNow(), pointers: [], vars: [{ name: 'index_queue', value: `[${q.join(' ')}]` }, { name: 'result', value: `[${result.join(',')}]` }], ...o })
  S({ marks: {}, stack: Q(), line: [3, 4, 5, 6], speaker: 'K', say: `Sort the cards from small to large: [${sorted.join(',')}]. Now imagine a row of empty slots (indices 0 to ${n - 1}); the queue holds these positions, and the position at the front is the next one to be revealed.` })
  for (let c = 0; c < n; c++) {
    const i = q.shift()
    result[i] = sorted[c]
    S({ marks: { [i]: 'add' }, stack: { type: 'queue', items: [i, ...q], marks: { 0: 'probe' }, label: 'index_queue' }, line: [7, 8, 9], speaker: 'K', mood: 'happy', say: `The next card revealed is the smallest, ${sorted[c]}: it belongs at the front position ${i}. Position ${i} leaves the queue.` })
    if (q.length) {
      const nxt = q.shift()
      S({ marks: { [i]: 'add' }, stack: { type: 'queue', items: [nxt, ...q], marks: { 0: 'probe' }, label: 'index_queue' }, line: [10, 11], speaker: 'K', mood: 'surprised', say: `By the rules, after revealing a card the next card moves to the bottom: position ${nxt} goes from the front to the back of the queue, and is not revealed this round.` })
      q.push(nxt)
    }
  }
  S({ marks: {}, stack: Q(), line: 12, speaker: 'K', mood: 'happy', say: `Every position is filled. From the top of the deck: Answer = [${result.join(',')}].` })
  return steps
}
