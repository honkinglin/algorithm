// Leetcode 216 · 组合总和 III
// 故事：从 1 到 9 里选 k 个不同的数，和是 n。从大到小选；和超了、或者剩下的数不够凑，就剪枝。
import { makeRecorder, only } from './_kit.js'
import { makeSearch, J } from './_backtrack.js'
import { T } from './_lang.js'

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
  if (!Number.isInteger(k) || !Number.isInteger(n) || k < 1 || k > 3) return only([], T('k 要在 1 到 3 之间。', 'k must be between 1 and 3.'))
  if (n < 1 || n > 24) return only([], T('n 要在 1 到 24 之间。', 'n must be between 1 and 24.'))
  const { steps, snap } = makeRecorder([])
  const S = makeSearch()
  const path = []
  snap({ ...S.view(), vars: [{ name: 'k', value: k }, { name: 'n', value: n }], line: [3, 4, 18], speaker: 'K', say: T(`从 1 到 9 里选 ${k} 个不同的数，和要等于 ${n}。从大到小选，选了 j 之后只能选更小的数（不会重复）。两种剪枝：① 当前的和已经超过 ${n}；② 就算把剩下最大的几个数都选上，也凑不够 ${n}。`, `Choose ${k} different numbers from 1 to 9 whose sum equals ${n}. Choose from large to small; after picking j we may only pick smaller numbers (no repeats). Two kinds of pruning: (1) the current sum already exceeds ${n}; (2) even taking the largest remaining numbers cannot reach ${n}.`) })
  // 子节点是否一进去就被剪枝（和代码里 dfs 开头的两个 return 一致）
  const prune = (i2, t2, len2) => {
    if (t2 > n) return T(`和变成 ${t2}，超过 ${n}`, `the sum becomes ${t2}, over ${n}`)
    const d = k - len2
    const minSum = ((i2 - d + 1 + i2) * d) / 2
    if (Math.floor(minSum) < n - t2) return d <= 0 ? T(`已经选够 ${k} 个，但和 ${t2} 不等于 ${n}`, `${k} numbers are chosen but the sum ${t2} is not ${n}`) : T(`还要选 ${d} 个，最多只能凑到 ${minSum}，不够 ${n - t2}`, `${d} more to choose, at most ${minSum} can be reached, short of ${n - t2}`)
    return null
  }
  function dfs(i, t) {
    let group = []
    const flush = () => {
      if (!group.length) return
      const back = S.take()
      const texts = group.map(([j, why]) => T(`选 ${j}：${why}`, `pick ${j}: ${why}`))
      group.forEach(([j]) => S.leaf(String(j), 'conflict', T('剪', 'cut')))
      snap({ ...S.view(), vars: [{ name: 'path', value: J(path) }, { name: 't', value: t }], line: [6, 7, 8, 9, 10], speaker: 'K', mood: 'surprised', say: T(`${back}${texts.join('；')}。这些选择一进去就被剪掉了（红色），不用再往下试。`, `${back}${texts.join('; ')}. These choices are pruned the moment they are made (red), so there is no need to go further.`) })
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
        snap({ ...S.view(), vars: [{ name: 'path', value: now }, { name: 't', value: t + j }], line: [11, 12, 13, 14, 15, 16], speaker: 'K', mood: 'happy', say: T(`${back}选 ${j}，路径 ${now}，选够 ${k} 个，和是 ${t + j} = ${n}，记录答案。`, `${back}Pick ${j}, path ${now}. ${k} numbers are chosen and the sum is ${t + j} = ${n}, so record the answer.`) })
      } else {
        snap({ ...S.view(), vars: [{ name: 'path', value: now }, { name: 't', value: t + j }], line: [14, 15, 16], speaker: 'K', say: T(`${back}选 ${j}，路径 ${now}，和是 ${t + j}，还要选 ${k - path.length} 个。继续往下选更小的数。`, `${back}Pick ${j}, path ${now}, sum ${t + j}, ${k - path.length} more to choose. Continue with smaller numbers.`) })
        dfs(j - 1, t + j)
      }
      path.pop()
      S.leave()
    }
    flush()
  }
  dfs(9, 0)
  snap({ ...S.view('add'), vars: [], line: [19], speaker: 'K', mood: 'happy', say: S.answers.length ? T(`搜索完了，一共 ${S.answers.length} 个组合。答案 = ${J(S.answers.map((a) => JSON.parse(a)))}。`, `The search is done: ${S.answers.length} combination${S.answers.length > 1 ? 's' : ''} in total. Answer = ${J(S.answers.map((a) => JSON.parse(a)))}.`) : T(`搜索完了，没有任何组合满足条件。答案 = []。`, `The search is done and no combination qualifies. Answer = [].`) })
  return steps
}
