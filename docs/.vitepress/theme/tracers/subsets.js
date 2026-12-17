// Leetcode 78 · 子集
// 故事：整理行李，每样东西「带」或「不带」。每走完最后一样，就是一种打包方案。
import { makeRecorder, only } from './_kit.js'
import { makeSearch, J } from './_backtrack.js'

export const code = `class Solution:
    def subsets(self, nums: List[int]) -> List[List[int]]:
        ans = []
        path = []
        n = len(nums)
        def dfs(i):
            if i >= n:
                ans.append(path.copy())
                return
            dfs(i + 1)
            path.append(nums[i])
            dfs(i + 1)
            path.pop()
        dfs(0)
        return ans
`

export function trace({ nums = [] } = {}) {
  if (!nums.length) return only([], '请输入至少一个数。')
  if (new Set(nums).size !== nums.length) return only([], '数字不能重复。')
  if (nums.length > 3) return only([], '最多 3 个数（子集个数是 2ⁿ）。')
  const n = nums.length
  const { steps, snap } = makeRecorder([])
  const S = makeSearch()
  const path = []
  snap({ ...S.view(), vars: [], line: [3, 4, 5, 14], speaker: 'K', say: `每个数有两种选择：不选（✗）或选（✓）。树的第 i 层决定第 i 个数。走到最后一层，路径上选了的数就是一个子集。先试「不选」，再试「选」。` })
  function dfs(i) {
    if (i >= n) return
    for (const take of [false, true]) {
      if (take) path.push(nums[i])
      const back = S.enter(`${nums[i]}${take ? '✓' : '✗'}`)
      const done = i + 1 === n
      const now = J(path)
      if (done) S.record(now)
      snap({ ...S.view(), vars: [{ name: 'path', value: now }], line: take ? [11, 12, 13, ...(done ? [7, 8, 9] : [])] : [10, ...(done ? [7, 8, 9] : [])], speaker: 'K', mood: done ? 'happy' : 'calm', say: `${back}第 ${i + 1} 个数 ${nums[i]}：${take ? '选它' : '不选它'}。已选的数是 ${now}。${done ? '所有数都决定完了，这就是一个子集，记录。' : `接着决定 ${nums[i + 1]}。`}` })
      dfs(i + 1)
      if (take) path.pop()
      S.leave()
    }
  }
  dfs(0)
  snap({ ...S.view('add'), vars: [], line: [15], speaker: 'K', mood: 'happy', say: `${n} 个数共有 2^${n} = ${2 ** n} 个子集（包括空集）。答案 = ${J(S.answers.map((a) => JSON.parse(a)))}。` })
  return steps
}
