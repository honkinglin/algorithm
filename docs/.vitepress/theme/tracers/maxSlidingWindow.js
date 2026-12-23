// Leetcode 239 · 滑动窗口最大值
// 故事：候选人队伍。新来的高个子把前面比他矮的全挤走，队首永远是窗口里最高的。
import { makeRecorder, win, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def maxSlidingWindow(self, nums: List[int], k: int) -> List[int]:
        q = deque()
        ans = []
        for i, x in enumerate(nums):
            while q and nums[q[-1]] <= x:
                q.pop()
            q.append(i)
            if q[0] <= i - k:
                q.popleft()
            if i >= k - 1:
                ans.append(nums[q[0]])
        return ans
`

export function trace({ nums = [], k = 0 } = {}) {
  const cells = nums.map(String)
  if (!nums.length || nums.length > 12) return only(cells, T('请输入 1 到 12 个数字。', 'Enter 1 to 12 numbers.'))
  if (k < 1 || k > nums.length) return only(cells, T(`k 要在 1 到 ${nums.length} 之间。`, `k must be between 1 and ${nums.length}.`))
  const { steps, snap } = makeRecorder(cells)
  const q = []
  const ans = []
  const queue = (mark) => ({ items: q.map((i) => String(nums[i])), type: 'queue', label: T('候选队列 q', 'candidates q'), marks: mark })
  const vars = () => [{ name: 'k', value: k }, { name: 'ans', value: JSON.stringify(ans) }]
  snap({ stack: queue(), vars: vars(), line: [3, 4], speaker: 'K', say: T(`窗口宽 ${k}，每个窗口报一个最大值。q 里只留「还有机会当最大值」的人，从队首到队尾越来越小。`, `The window is ${k} wide and reports one maximum each. q keeps only those who can still be a maximum, decreasing from front to back.`) })
  for (let i = 0; i < nums.length; i++) {
    const x = nums[i]
    const gone = []
    while (q.length && nums[q[q.length - 1]] <= x) gone.push(nums[q.pop()])
    q.push(i)
    const start = Math.max(0, i - k + 1)
    snap({ window: win(start, i), marks: { [i]: 'add' }, right: i, stack: queue({ [q.length - 1]: 'add' }), vars: vars(), line: [5, 6, 7, 8], speaker: 'R', mood: gone.length ? 'happy' : 'calm', say: gone.length ? T(`${x} 进场。队尾的 ${gone.join('、')} 不比它大、又比它先离场，永远没机会了，挤走。`, `${x} arrives. ${gone.join(', ')} at the back are no bigger and leave earlier, so they never get a chance: remove them.`) : T(`${x} 进场，排到队尾。`, `${x} arrives and joins the back.`) })
    if (q[0] <= i - k) {
      const out = nums[q.shift()]
      snap({ window: win(start, i), marks: { [i - k]: 'drop' }, right: i, stack: queue(), vars: vars(), line: [9, 10], speaker: 'K', mood: 'surprised', say: T(`队首的 ${out}（下标 ${i - k}）已经滑出窗口，离队。`, `The front, ${out} (index ${i - k}), has slid out of the window and leaves.`) })
    }
    if (i >= k - 1) {
      ans.push(nums[q[0]])
      snap({ window: win(start, i), marks: { [q[0]]: 'probe' }, right: i, stack: queue({ 0: 'probe' }), vars: vars(), line: [11, 12], speaker: 'K', mood: 'happy', say: T(`窗口装满了，最大值就是队首：${nums[q[0]]}。`, `The window is full, and its maximum is the front of the queue: ${nums[q[0]]}.`) })
    }
  }
  snap({ stack: queue(), vars: vars(), line: 13, speaker: 'K', mood: 'happy', say: T(`所有窗口都报完了。答案 = ${JSON.stringify(ans)}。`, `Every window has reported. Answer = ${JSON.stringify(ans)}.`) })
  return steps
}
