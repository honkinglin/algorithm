// Leetcode 77 · 组合
// 故事：从 1 到 n 里选 k 个号码，不看顺序。从大到小选，下一个只能选更小的，这样不会重复。
import { makeRecorder, only } from './_kit.js'
import { makeSearch, J } from './_backtrack.js'

export const code = `class Solution:
    def combine(self, n: int, k: int) -> List[List[int]]:
        ans = []
        path = []
        def dfs(i):
            if i < k - len(path):
                return
            if len(path) == k:
                ans.append(path.copy())
                return
            for j in range(i, 0, -1):
                path.append(j)
                dfs(j - 1)
                path.pop()
        dfs(n)
        return ans
`

export function trace({ n = 0, k = 0 } = {}) {
  if (!Number.isInteger(n) || !Number.isInteger(k) || n < 1 || k < 1 || k > n) return only([], '要满足 1 ≤ k ≤ n。')
  if (n > 5) return only([], 'n 最多 5。')
  const { steps, snap } = makeRecorder([])
  const S = makeSearch()
  const path = []
  snap({ ...S.view(), vars: [{ name: 'n', value: n }, { name: 'k', value: k }], line: [3, 4, 15], speaker: 'K', say: `从 1 到 ${n} 里选 ${k} 个数。从大到小选：选了 j 之后，下一个只能从比 j 小的数里选，所以不会选出重复的组合（比如 [2,3] 和 [3,2] 只会出现一次）。` })
  function dfs(i) {
    // 进入时的剪枝检查由调用者完成（用「节点」表示一次选择）
    for (let j = i; j > 0; j--) {
      path.push(j)
      const back = S.enter(j)
      const d = k - path.length
      const now = J(path)
      if (j - 1 < d) {
        S.mark('conflict', '不够')
        snap({ ...S.view(), vars: [{ name: 'path', value: now }], line: [6, 7, 11, 12], speaker: 'K', mood: 'surprised', say: `${back}选 ${j}，路径 ${now}。还要再选 ${d} 个，可是比 ${j} 小的数只剩 ${j - 1} 个，不够了，剪枝，不用往下试。` })
      } else if (path.length === k) {
        S.record(now)
        snap({ ...S.view(), vars: [{ name: 'path', value: now }], line: [8, 9, 10, 11, 12], speaker: 'K', mood: 'happy', say: `${back}选 ${j}，路径 ${now}，已经选够 ${k} 个，记录答案。` })
      } else {
        snap({ ...S.view(), vars: [{ name: 'path', value: now }], line: [11, 12, 13], speaker: 'K', say: `${back}选 ${j}，路径 ${now}，还要再选 ${d} 个，继续从比 ${j} 小的数里选。` })
        dfs(j - 1)
      }
      path.pop()
      S.leave()
    }
  }
  dfs(n)
  snap({ ...S.view('add'), vars: [], line: [14], speaker: 'K', mood: 'happy', say: `所有组合都找到了，一共 ${S.answers.length} 个。答案 = ${J(S.answers.map((a) => JSON.parse(a)))}。` })
  return steps
}
