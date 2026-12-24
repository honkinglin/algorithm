// Leetcode 817 · 链表组件
// 故事：数小团体：队伍里挨在一起的「自己人」算一团，只在每团的最后一个人那里记数。
import { makeRecorder, only } from './_kit.js'
import { chain, ptr, view, checkVals } from './_list.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def numComponents(self, head: Optional[ListNode], nums: List[int]) -> int:
        chosen = set(nums)
        count, cur = 0, head
        while cur:
            if cur.val in chosen and (not cur.next or cur.next.val not in chosen):
                count += 1
            cur = cur.next
        return count
`

export function trace({ head = [], nums = [] } = {}) {
  const bad = checkVals(head, 10)
  if (bad) return only([], bad)
  const chosen = new Set(nums)
  const nodes = head.map(String)
  const nx = chain(nodes.length)
  const { steps, snap } = makeRecorder([])
  const done = {}
  head.forEach((v, i) => { if (chosen.has(v)) done[i] = 'add' })
  let count = 0
  const S = (cur, o) => snap({ cells: [], ...view(nodes, nx, { marks: { ...done, ...(cur === null ? {} : { [cur]: 'probe' }) }, pointers: [ptr('cur', cur)] }), vars: [{ name: 'chosen', value: JSON.stringify(nums) }, { name: 'count', value: count }], ...o })
  S(null, { line: [3, 4], speaker: 'K', say: T('绿色的是 nums 里的人。连在一起的绿色算一个组件，问一共几个。', 'Green nodes appear in nums. Each unbroken run of green is one component; how many are there?') })
  head.forEach((v, i) => {
    const mine = chosen.has(v)
    const end = mine && !(i + 1 < head.length && chosen.has(head[i + 1]))
    if (end) count++
    S(i, { line: end ? [5, 6, 7] : [5, 6, 8], speaker: 'K', mood: end ? 'happy' : 'calm', say: end ? T(`${v} 是自己人，后面不是了：这一团到头，count = ${count}。`, `${v} is chosen and the next one is not: this run ends, count = ${count}.`) : mine ? T(`${v} 是自己人，后面还接着自己人，先不数。`, `${v} is chosen and so is the next one, so wait.`) : T(`${v} 不在 nums 里，走过去。`, `${v} is not in nums; walk on.`) })
  })
  S(null, { line: 9, speaker: 'K', mood: 'happy', say: T(`走完了。答案 = ${count}。`, `The walk is over. Answer = ${count}.`) })
  return steps
}
