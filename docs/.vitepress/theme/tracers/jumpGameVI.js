// Leetcode 1696 · 跳跃游戏 VI
// 故事：每次最多跳 k 格，分数要最大：从最近 k 格里分数最高的那格跳过来。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def maxResult(self, nums: List[int], k: int) -> int:
        score = [nums[0]]
        q = deque([0])
        for i in range(1, len(nums)):
            if q[0] < i - k:
                q.popleft()
            score.append(nums[i] + score[q[0]])
            while q and score[q[-1]] <= score[i]:
                q.pop()
            q.append(i)
        return score[-1]
`

export function trace({ nums = [], k = 1 } = {}) {
  if (!nums.length || nums.length > 10 || k < 1 || k > 10) return only(nums, T('nums 有 1 到 10 个整数，k 在 1 到 10 之间。', 'nums holds 1 to 10 integers and k is between 1 and 10.'))
  const { steps, snap } = makeRecorder(nums)
  const score = [nums[0]]
  const q = [0]
  const S = (i, o) => snap({ right: i, stack: { type: 'queue', items: q.map((j) => `${j}:${score[j]}`), label: T('候选', 'candidates') }, vars: [{ name: 'score', value: JSON.stringify(score) }], ...o })
  S(0, { line: [3, 4], speaker: 'K', say: T(`从下标 0 出发，score[0] = ${nums[0]}。每次最多向右跳 ${k} 格。`, `Start at index 0 with score ${nums[0]}. Each jump moves at most ${k} to the right.`) })
  for (let i = 1; i < nums.length; i++) {
    if (q[0] < i - k) q.shift()
    const from = q[0]
    score.push(nums[i] + score[from])
    while (q.length && score[q[q.length - 1]] <= score[i]) q.pop()
    q.push(i)
    S(i, { marks: { [from]: 'add' }, line: [6, 8, 9, 10, 11], speaker: 'K', say: T(`到下标 ${i}：从 ${from} 跳来最划算，${nums[i]} + ${score[from]} = ${score[i]}。`, `Index ${i}: jumping from ${from} is best, ${nums[i]} + ${score[from]} = ${score[i]}.`) })
  }
  const out = score[score.length - 1]
  S(null, { line: 12, speaker: 'K', mood: 'happy', say: T(`终点的分数就是结果。答案 = ${out}。`, `The score at the last index is the result. Answer = ${out}.`) })
  return steps
}
