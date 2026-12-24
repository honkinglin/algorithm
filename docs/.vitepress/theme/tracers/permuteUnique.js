// Leetcode 47 · 全排列 II
// 故事：排座位时有双胞胎：同一个位置上，长得一样的人只试一次。
import { makeRecorder, only } from './_kit.js'
import { makeSearch, J } from './_backtrack.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def permuteUnique(self, nums: List[int]) -> List[List[int]]:
        nums.sort()
        res, path = [], []
        used = [False] * len(nums)
        def dfs():
            if len(path) == len(nums):
                res.append(path[:])
                return
            for i, x in enumerate(nums):
                if used[i] or (i and nums[i - 1] == x and not used[i - 1]):
                    continue
                used[i] = True
                path.append(x)
                dfs()
                path.pop()
                used[i] = False
        dfs()
        return res
`

export function trace({ nums = [] } = {}) {
  if (!nums.length || nums.length > 4) return only([], T('请输入 1 到 4 个整数。', 'Enter 1 to 4 integers.'))
  const a = [...nums].sort((x, y) => x - y)
  const { steps, snap } = makeRecorder([])
  const S = makeSearch()
  const used = a.map(() => false)
  const path = []
  const res = []
  snap({ ...S.view(), line: [3, 4, 5], speaker: 'K', say: T(`先排序得 [${a.join(', ')}]，让相同的数站在一起。`, `Sort to [${a.join(', ')}] so equal numbers stand together.`) })
  const dfs = () => {
    if (path.length === a.length) {
      res.push([...path])
      S.record(path.join(''))
      snap({ ...S.view('add'), line: [7, 8, 9], speaker: 'K', mood: 'happy', say: T(`${S.take()}排满了，记下 [${path.join(', ')}]。`, `${S.take()}All seats are filled; record [${path.join(', ')}].`) })
      return
    }
    a.forEach((x, i) => {
      if (used[i]) return
      if (i && a[i - 1] === x && !used[i - 1]) {
        S.leaf(String(x), 'conflict', T('重', 'dup'))
        if (steps.length < 30) snap({ ...S.view(), line: [11, 12], speaker: 'K', say: T(`${S.take()}这个位置已经试过一个 ${x} 了，第二个跳过。`, `${S.take()}This seat already tried a ${x}, so skip its twin.`) })
        return
      }
      used[i] = true
      path.push(x)
      const lead = S.enter(String(x))
      if (steps.length < 30) snap({ ...S.view(), line: [13, 14, 15], speaker: 'K', say: T(`${lead}第 ${path.length} 个位置放 ${x}。`, `${lead}Put ${x} in seat ${path.length}.`) })
      dfs()
      S.leave()
      path.pop()
      used[i] = false
    })
  }
  dfs()
  snap({ ...S.view('warn'), line: [18, 19], speaker: 'K', mood: 'happy', say: T(`搜索完毕。答案 = ${J(res)}。`, `The search is over. Answer = ${J(res)}.`) })
  return steps
}
