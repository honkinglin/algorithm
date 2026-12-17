// Leetcode 216 · 组合总和 III
// 故事：从 1 到 9 里选 k 个不同的数，和是 n。从大到小选；和超了、或者剩下的数不够凑，就剪枝。
import { makeRecorder, only } from './_kit.js'
import { makeSearch, J } from './_backtrack.js'

export const code = `class Solution:
    def combinationSum3(self, k: int, n: int) -> List[List[int]]:
        ans = []
        path = []
        def dfs(i, t):
            if t > n:
                return
            d = k - len(path)
            min_sum = (i - d + 1 + i) * d // 2
            if min_sum < n - t:
                return
            if len(path) == k and t == n:
                ans.append(path.copy())
                return
            for j in range(i, 0, -1):
                path.append(j)
                dfs(j - 1, t + j)
                path.pop()
        dfs(9, 0)
        return ans
`

export function trace({ k = 0, n = 0 } = {}) {
  if (!Number.isInteger(k) || !Number.isInteger(n) || k < 1 || k > 3) return only([], 'k 要在 1 到 3 之间。')
  if (n < 1 || n > 24) return only([], 'n 要在 1 到 24 之间。')
  const { steps, snap } = makeRecorder([])
  const S = makeSearch()
  const path = []
  snap({ ...S.view(), vars: [{ name: 'k', value: k }, { name: 'n', value: n }], line: [3, 4, 18], speaker: 'K', say: `从 1 到 9 里选 ${k} 个不同的数，和要等于 ${n}。从大到小选，选了 j 之后只能选更小的数（不会重复）。两种剪枝：① 当前的和已经超过 ${n}；② 就算把剩下最大的几个数都选上，也凑不够 ${n}。` })
  // 子节点是否一进去就被剪枝（和代码里 dfs 开头的两个 return 一致）
  const prune = (i2, t2, len2) => {
    if (t2 > n) return `和变成 ${t2}，超过 ${n}`
    const d = k - len2
    const minSum = ((i2 - d + 1 + i2) * d) / 2
    if (Math.floor(minSum) < n - t2) return d <= 0 ? `已经选够 ${k} 个，但和 ${t2} 不等于 ${n}` : `还要选 ${d} 个，最多只能凑到 ${minSum}，不够 ${n - t2}`
    return null
  }
  function dfs(i, t) {
    let group = []
    const flush = () => {
      if (!group.length) return
      const back = S.take()
      const texts = group.map(([j, why]) => `选 ${j}：${why}`)
      group.forEach(([j]) => S.leaf(String(j), 'conflict', '剪'))
      snap({ ...S.view(), vars: [{ name: 'path', value: J(path) }, { name: 't', value: t }], line: [6, 7, 8, 9, 10], speaker: 'K', mood: 'surprised', say: `${back}${texts.join('；')}。这些选择一进去就被剪掉了（红色），不用再往下试。` })
      group = []
    }
    for (let j = i; j > 0; j--) {
      const why = prune(j - 1, t + j, path.length + 1)
      const fullHit = path.length + 1 === k && t + j === n
      if (why && !fullHit) { group.push([j, why]); continue }
      flush()
      path.push(j)
      const back = S.enter(j)
      const now = J(path)
      if (fullHit) {
        S.record(now)
        snap({ ...S.view(), vars: [{ name: 'path', value: now }, { name: 't', value: t + j }], line: [11, 12, 13, 14, 15, 16], speaker: 'K', mood: 'happy', say: `${back}选 ${j}，路径 ${now}，选够 ${k} 个，和是 ${t + j} = ${n}，记录答案。` })
      } else {
        snap({ ...S.view(), vars: [{ name: 'path', value: now }, { name: 't', value: t + j }], line: [14, 15, 16], speaker: 'K', say: `${back}选 ${j}，路径 ${now}，和是 ${t + j}，还要选 ${k - path.length} 个。继续往下选更小的数。` })
        dfs(j - 1, t + j)
      }
      path.pop()
      S.leave()
    }
    flush()
  }
  dfs(9, 0)
  snap({ ...S.view('add'), vars: [], line: [19], speaker: 'K', mood: 'happy', say: S.answers.length ? `搜索完了，一共 ${S.answers.length} 个组合。答案 = ${J(S.answers.map((a) => JSON.parse(a)))}。` : `搜索完了，没有任何组合满足条件。答案 = []。` })
  return steps
}
