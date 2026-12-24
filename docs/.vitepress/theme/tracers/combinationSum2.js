// Leetcode 40 · 组合总和 II
// 故事：凑钱，但每张钞票只能用一次；同一层里，面值一样的钞票只试第一张。
import { makeRecorder, only } from './_kit.js'
import { makeSearch, J } from './_backtrack.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def combinationSum2(self, candidates: List[int], target: int) -> List[List[int]]:
        candidates.sort()
        ans, path = [], []
        def dfs(start, rest):
            if rest == 0:
                ans.append(path.copy())
                return
            for i in range(start, len(candidates)):
                x = candidates[i]
                if x > rest:
                    break
                if i > start and x == candidates[i - 1]:
                    continue
                path.append(x)
                dfs(i + 1, rest - x)
                path.pop()
        dfs(0, target)
        return ans
`

export function trace({ candidates = [], target = 0 } = {}) {
  const c = [...candidates].sort((a, b) => a - b)
  if (!c.length || c[0] < 1) return only([], T('candidates 要是正整数。', 'candidates must be positive integers.'))
  if (c.length > 6 || target < 1 || target > 10) return only([], T('为了让决策树看得清：最多 6 个数，target 在 1 到 10 之间。', 'To keep the tree readable: at most 6 numbers and target between 1 and 10.'))
  const { steps, snap } = makeRecorder([])
  const S = makeSearch()
  const path = []
  const vars = (rest) => [{ name: 'path', value: J(path) }, { name: 'rest', value: rest }]
  snap({ ...S.view(), vars: vars(target), line: [3, 4, 18], speaker: 'K', say: T(`排好序是 ${J(c)}，每个位置的数最多用一次，要凑出 ${target}。rest = 还差多少。`, `Sorted: ${J(c)}. Each position is used at most once to make ${target}. rest = how much is still needed.`) })
  function dfs(start, rest) {
    for (let i = start; i < c.length; i++) {
      const x = c[i]
      if (x > rest) {
        const back = S.take()
        S.leaf(String(x), 'conflict', T('超', 'over'))
        snap({ ...S.view(), vars: vars(rest), line: [11, 12], speaker: 'K', mood: 'surprised', say: T(`${back}${x} 比还差的 ${rest} 大，后面的更大，直接 break。`, `${back}${x} is more than the ${rest} still needed, and later ones are no smaller, so break.`) })
        break
      }
      if (i > start && x === c[i - 1]) {
        const back = S.take()
        S.leaf(String(x), 'conflict', T('重', 'dup'))
        snap({ ...S.view(), vars: vars(rest), line: [13, 14], speaker: 'K', say: T(`${back}这一层刚试过一个 ${x}，再试会得到重复的组合，跳过。`, `${back}This level already tried a ${x}; trying again would repeat combinations, so skip.`) })
        continue
      }
      path.push(x)
      const back = S.enter(x)
      const left = rest - x
      if (left === 0) {
        S.record(J(path))
        snap({ ...S.view(), vars: vars(left), line: [15, 16, 6, 7, 8], speaker: 'K', mood: 'happy', say: T(`${back}拿 ${x}，正好凑够！记下 ${J(path)}。`, `${back}Take ${x}: exactly enough! Record ${J(path)}.`) })
      } else {
        snap({ ...S.view(), vars: vars(left), line: [10, 15, 16], speaker: 'K', say: T(`${back}拿 ${x}，还差 ${left}。下一层只能从它后面的数里拿。`, `${back}Take ${x}, ${left} still needed. The next level may only use numbers after it.`) })
        dfs(i + 1, left)
      }
      path.pop()
      S.leave()
    }
  }
  dfs(0, target)
  const res = S.answers.map((a) => JSON.parse(a))
  snap({ ...S.view('add'), vars: [], line: [19], speaker: 'K', mood: 'happy', say: T(`搜索完了，一共 ${res.length} 个组合。答案 = ${J(res)}。`, `The search is done: ${res.length} combination${res.length === 1 ? '' : 's'}. Answer = ${J(res)}.`) })
  return steps
}
