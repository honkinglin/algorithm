// Leetcode 39 · 组合总和
// 故事：凑钱。同一种面值可以反复拿；为了不重复，只能拿「当前这种或更大的」。
import { makeRecorder, only } from './_kit.js'
import { makeSearch, J } from './_backtrack.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def combinationSum(self, candidates: List[int], target: int) -> List[List[int]]:
        candidates.sort()
        ans = []
        path = []
        def dfs(start, rest):
            if rest == 0:
                ans.append(path.copy())
                return
            for i in range(start, len(candidates)):
                x = candidates[i]
                if x > rest:
                    break
                path.append(x)
                dfs(i, rest - x)
                path.pop()
        dfs(0, target)
        return ans
`

export function trace({ candidates = [], target = 0 } = {}) {
  const c = [...new Set(candidates)].sort((a, b) => a - b)
  if (!c.length || c[0] < 2) return only([], T('candidates 要是不小于 2 的整数。', 'candidates must be integers of at least 2.'))
  if (c.length > 4 || target < 1 || target > 10) return only([], T('为了让决策树看得清：最多 4 个数，target 在 1 到 10 之间。', 'To keep the tree readable: at most 4 numbers and target between 1 and 10.'))
  const { steps, snap } = makeRecorder([])
  const S = makeSearch()
  const path = []
  const vars = (rest) => [{ name: 'path', value: J(path) }, { name: 'rest', value: rest }]
  snap({ ...S.view(), vars: vars(target), line: [3, 4, 5, 17], speaker: 'K', say: T(`用 ${J(c)} 里的数凑出 ${target}，同一个数可以用很多次。先排序。rest = 还差多少。`, `Make ${target} from the numbers ${J(c)}, each usable any number of times. Sort first. rest = how much is still needed.`) })
  function dfs(start, rest) {
    for (let i = start; i < c.length; i++) {
      const x = c[i]
      if (x > rest) {
        const back = S.take()
        S.leaf(String(x), 'conflict', T('超', 'over'))
        snap({ ...S.view(), vars: vars(rest), line: [10, 11, 12, 13], speaker: 'K', mood: 'surprised', say: T(`${back}${x} 比还差的 ${rest} 大。后面的数更大，直接 break。`, `${back}${x} is more than the ${rest} still needed. Later numbers are bigger still, so break.`) })
        break
      }
      path.push(x)
      const back = S.enter(x)
      const left = rest - x
      if (left === 0) {
        S.record(J(path))
        snap({ ...S.view(), vars: vars(left), line: [14, 15, 7, 8, 9], speaker: 'K', mood: 'happy', say: T(`${back}拿 ${x}，正好凑够！记下 ${J(path)}。`, `${back}Take ${x}: exactly enough! Record ${J(path)}.`) })
      } else {
        snap({ ...S.view(), vars: vars(left), line: [10, 11, 14, 15], speaker: 'K', say: T(`${back}拿 ${x}，还差 ${left}。下一层还能从 ${x} 开始拿。`, `${back}Take ${x}, ${left} still needed. The next level may start from ${x} again.`) })
        dfs(i, left)
      }
      path.pop()
      S.leave()
    }
  }
  dfs(0, target)
  const res = S.answers.map((a) => JSON.parse(a))
  snap({ ...S.view('add'), vars: [], line: [18], speaker: 'K', mood: 'happy', say: T(`搜索完了，一共 ${res.length} 个组合。答案 = ${J(res)}。`, `The search is done: ${res.length} combination${res.length === 1 ? '' : 's'}. Answer = ${J(res)}.`) })
  return steps
}
