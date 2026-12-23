// Leetcode 169 · 多数元素
// 故事：擂台赛。不同门派的人两两抵消，人数过半的那一派一定能留到最后。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def majorityElement(self, nums: List[int]) -> int:
        candidate, count = None, 0
        for x in nums:
            if count == 0:
                candidate = x
            count += 1 if x == candidate else -1
        return candidate
`

export function trace({ nums = [] } = {}) {
  const cells = nums.map(String)
  if (!nums.length || nums.length > 12) return only(cells.slice(0, 12), T('请输入 1 到 12 个数字。', 'Enter 1 to 12 numbers.'))
  if (!nums.some((x) => nums.filter((y) => y === x).length * 2 > nums.length)) return only(cells, T('需要有一个数出现超过一半的次数（题目保证一定有）。', 'One value must appear more than half the time (the problem guarantees it).'))
  const { steps, snap } = makeRecorder(cells)
  let cand = null
  let count = 0
  const vars = () => [{ name: 'candidate', value: cand ?? '—' }, { name: 'count', value: count }]
  snap({ vars: vars(), line: 3, speaker: 'K', say: T('擂台上同时只有一个门派。自己人上台加 1，别人上台减 1（两人同归于尽）。', 'Only one side holds the ring. A teammate adds 1, a rival subtracts 1 (both knock each other out).') })
  nums.forEach((x, i) => {
    const fresh = count === 0
    if (fresh) cand = x
    count += x === cand ? 1 : -1
    snap({ marks: { [i]: x === cand ? 'add' : 'conflict' }, right: i, vars: vars(), line: fresh ? [5, 6, 7] : [7], speaker: 'K', mood: x === cand ? 'happy' : 'surprised', say: fresh ? T(`擂台空了，${x} 当新的擂主，count = 1。`, `The ring is empty, so ${x} takes it, count = 1.`) : x === cand ? T(`${x} 是自己人，count 加到 ${count}。`, `${x} is a teammate, count rises to ${count}.`) : T(`${x} 是对手，抵消掉一个，count 减到 ${count}。`, `${x} is a rival and cancels one, count drops to ${count}.`) })
  })
  snap({ marks: Object.fromEntries(nums.map((x, i) => [i, x === cand ? 'add' : 'drop'])), vars: vars(), line: 8, speaker: 'K', mood: 'happy', say: T(`过半的那一派一定撑到最后。答案 = ${cand}。`, `The side with more than half always survives. Answer = ${cand}.`) })
  return steps
}
