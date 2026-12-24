// Leetcode 90 · 子集 II
// 故事：装零食袋：袋子里有一样的糖，同一层里一样的糖只拿第一颗去试。
import { makeRecorder, only } from './_kit.js'
import { makeSearch, J } from './_backtrack.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def subsetsWithDup(self, nums: List[int]) -> List[List[int]]:
        nums.sort()
        ans, path = [], []
        def dfs(start):
            ans.append(path.copy())
            for i in range(start, len(nums)):
                if i > start and nums[i] == nums[i - 1]:
                    continue
                path.append(nums[i])
                dfs(i + 1)
                path.pop()
        dfs(0)
        return ans
`

export function trace({ nums = [] } = {}) {
  const a = [...nums].sort((x, y) => x - y)
  if (a.length > 5) return only([], T('为了让决策树看得清，最多 5 个数。', 'To keep the tree readable, at most 5 numbers.'))
  const { steps, snap } = makeRecorder([])
  const S = makeSearch()
  const path = []
  const vars = () => [{ name: 'path', value: J(path) }]
  S.record('[]')
  snap({ ...S.view(), vars: vars(), line: [3, 4, 6, 13], speaker: 'K', say: T(`排好序是 ${J(a)}。每走到一个节点就记下当前的 path，先记下空集。`, `Sorted: ${J(a)}. Every node we reach records the current path; first the empty set.`) })
  function dfs(start) {
    for (let i = start; i < a.length; i++) {
      const x = a[i]
      if (i > start && x === a[i - 1]) {
        const back = S.take()
        S.leaf(String(x), 'conflict', T('重', 'dup'))
        snap({ ...S.view(), vars: vars(), line: [8, 9], speaker: 'K', say: T(`${back}这一层已经用 ${x} 开过头了，再来一次只会得到同样的子集，跳过。`, `${back}This level already started with a ${x}; doing it again would repeat subsets, so skip.`) })
        continue
      }
      path.push(x)
      const back = S.enter(x)
      S.record(J(path))
      snap({ ...S.view(), vars: vars(), line: [10, 11, 6], speaker: 'K', mood: 'happy', say: T(`${back}放进 ${x}，记下子集 ${J(path)}。`, `${back}Add ${x} and record the subset ${J(path)}.`) })
      dfs(i + 1)
      path.pop()
      S.leave()
    }
  }
  dfs(0)
  const res = S.answers.map((s) => JSON.parse(s))
  snap({ ...S.view('add'), vars: [], line: 14, speaker: 'K', mood: 'happy', say: T(`搜索完了，一共 ${res.length} 个不同的子集。答案 = ${J(res)}。`, `The search is done: ${res.length} distinct subset${res.length === 1 ? '' : 's'}. Answer = ${J(res)}.`) })
  return steps
}
