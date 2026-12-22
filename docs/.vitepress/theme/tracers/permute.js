// Leetcode 46 · 全排列
// 故事：给 n 个人排队拍照。第 1 个位置选谁？第 2 个位置从剩下的人里选……选完拍一张，再换人。
import { makeRecorder, only } from './_kit.js'
import { makeSearch, J } from './_backtrack.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def permute(self, nums: List[int]) -> List[List[int]]:
        ans = []
        path = []
        n = len(nums)
        def dfs(i, s):
            if i == n:
                ans.append(path.copy())
                return
            for x in nums:
                if x in s:
                    path.append(x)
                    dfs(i + 1, s - {x})
                    path.pop()
        dfs(0, set(nums))
        return ans
`

export function trace({ nums = [] } = {}) {
  if (!nums.length) return only([], T('请输入至少一个数。', 'Please enter at least one number.'))
  if (new Set(nums).size !== nums.length) return only([], T('数字不能重复。', 'Numbers must be distinct.'))
  if (nums.length > 3) return only([], T('最多 3 个数（排列数是 n!，再多画不下）。', 'At most 3 numbers (there are n! permutations; more would not fit).'))
  const n = nums.length
  const { steps, snap } = makeRecorder([])
  const S = makeSearch()
  const path = []
  const left = new Set(nums)
  snap({ ...S.view(), vars: [], line: [3, 4, 5, 15], speaker: 'K', say: T(`${n} 个数排成一排，每个数只能用一次。树的第 i 层是在选第 i 个位置放谁：每一层都从「还没用过的数」里选一个。`, `${n} numbers are arranged in a row, each used once. Level i of the tree decides who goes into position i: every level picks one of the numbers not used yet.`) })
  function dfs(i) {
    for (const x of nums) {
      if (!left.has(x)) continue
      path.push(x)
      left.delete(x)
      const back = S.enter(x)
      const done = i + 1 === n
      const rest = nums.filter((y) => left.has(y))
      if (done) S.record(J(path).replace(/,/g, ','))
      snap({ ...S.view(), vars: [{ name: 'path', value: J(path) }], line: [10, 11, 12, 13, ...(done ? [7, 8, 9] : [])], speaker: 'K', mood: done ? 'happy' : 'calm', say: T(`${back}第 ${i + 1} 个位置放 ${x}，排列目前是 ${J(path)}。${done ? '所有数都用上了，记录这个排列。' : `还剩 ${rest.join('、')} 可以选，继续下一个位置。`}`, `${back}Put ${x} in position ${i + 1}; the permutation so far is ${J(path)}. ${done ? 'All numbers are used, so record this permutation.' : `${rest.join(', ')} can still be chosen, so move on to the next position.`}`) })
      if (!done) dfs(i + 1)
      left.add(x)
      path.pop()
      S.leave()
    }
  }
  dfs(0)
  snap({ ...S.view('add'), vars: [], line: [16], speaker: 'K', mood: 'happy', say: T(`所有排列都找到了，一共 ${S.answers.length} 种。答案 = ${J(S.answers.map((a) => JSON.parse(a)))}。`, `All permutations are found: ${S.answers.length} in total. Answer = ${J(S.answers.map((a) => JSON.parse(a)))}.`) })
  return steps
}
