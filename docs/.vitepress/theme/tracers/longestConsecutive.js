// Leetcode 128 · 最长连续序列
// 故事：只有「队头」（前面那个数不存在的人）才开始往后数。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def longestConsecutive(self, nums: List[int]) -> int:
        seen = set(nums)
        best = 0
        for x in seen:
            if x - 1 in seen:
                continue
            y = x
            while y + 1 in seen:
                y += 1
            best = max(best, y - x + 1)
        return best
`

export function trace({ nums = [] } = {}) {
  if (nums.length > 12) return only(nums.map(String), T('最多 12 个数字。', 'At most 12 numbers.'))
  const vals = [...new Set(nums)]
  const cells = vals.map(String)
  const { steps, snap } = makeRecorder(cells)
  const at = new Map(vals.map((v, i) => [v, i]))
  const done = {}
  let best = 0
  const vars = () => [{ name: 'best', value: best }]
  snap({ vars: vars(), line: [3, 4], speaker: 'K', say: T('要找数值连续的最长一串，和它们在数组里的位置无关。先把所有数放进集合（重复的只留一个），查「某个数在不在」只要 O(1)。', 'Find the longest run of consecutive values, wherever they sit in the array. Put all numbers in a set (duplicates collapse); asking whether a number is present takes O(1).') })
  for (const x of vals) {
    if (at.has(x - 1)) {
      snap({ marks: { ...done, [at.get(x)]: 'warn', [at.get(x - 1)]: 'ext' }, vars: vars(), line: [5, 6, 7], speaker: 'K', say: T(`${x} 前面还有 ${x - 1}，它不是队头，跳过。`, `${x} has ${x - 1} before it, so it is not the head of a run. Skip.`) })
      continue
    }
    const run = [x]
    while (at.has(run[run.length - 1] + 1)) run.push(run[run.length - 1] + 1)
    const rec = run.length > best
    best = Math.max(best, run.length)
    for (const v of run) done[at.get(v)] = 'add'
    snap({ marks: { ...done, [at.get(x)]: 'probe' }, vars: vars(), line: [5, 6, 8, 9, 10, 11], speaker: 'K', mood: rec ? 'happy' : 'calm', say: T(`${x - 1} 不在集合里，${x} 是队头。往后数：${run.join(' → ')}，长 ${run.length}` + (rec ? '，刷新纪录 🎉' : '。'), `${x - 1} is not in the set, so ${x} heads a run. Count on: ${run.join(' → ')}, length ${run.length}` + (rec ? ', a new record 🎉' : '.')) })
  }
  snap({ marks: done, vars: vars(), line: 12, speaker: 'K', mood: 'happy', say: T(`每个队头都数过了。答案 = ${best}。`, `Every head has been counted. Answer = ${best}.`) })
  return steps
}
