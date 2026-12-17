// Leetcode 131 · 分割回文串
// 故事：切蛋糕。从当前位置往后试每个切口，切下来的这一块必须是回文才算数，再从切口处继续切。
import { makeRecorder, only } from './_kit.js'
import { makeSearch, J } from './_backtrack.js'

export const code = `class Solution:
    def partition(self, s: str) -> List[List[str]]:
        ans = []
        path = []
        n = len(s)
        def dfs(i):
            if i == n:
                ans.append(path.copy())
                return
            for j in range(i, n):
                t = s[i:j + 1]
                if t == t[::-1]:
                    path.append(t)
                    dfs(j + 1)
                    path.pop()
        dfs(0)
        return ans
`

export function trace({ s = '' } = {}) {
  if (!s) return only([], '请输入一个非空字符串。')
  if (s.length > 5) return only([], '最多 5 个字符。')
  const n = s.length
  const { steps, snap } = makeRecorder([])
  const S = makeSearch()
  const path = []
  snap({ ...S.view(), vars: [], line: [3, 4, 5, 16], speaker: 'K', say: `把「${s}」切成若干块，每一块都要是回文（正着读反着读一样）。从最前面开始，试每个切口：切下来的这一块如果是回文，就记下来，再从切口处继续切；不是回文就不用往下切了（红色）。` })
  function dfs(i) {
    for (let j = i; j < n; j++) {
      const t = s.slice(i, j + 1)
      const pal = t === [...t].reverse().join('')
      if (!pal) {
        const back = S.take()
        S.leaf(t, 'conflict', '✗')
        snap({ ...S.view(), vars: [{ name: 'path', value: J(path) }], line: [10, 11, 12], speaker: 'K', mood: 'surprised', say: `${back}从第 ${i} 个字符切到第 ${j} 个：「${t}」，不是回文，这一块不行，换更长的一块。` })
        continue
      }
      path.push(t)
      const back = S.enter(t)
      const done = j + 1 === n
      const now = J(path)
      if (done) S.record(path.join('|'))
      snap({ ...S.view(), vars: [{ name: 'path', value: now }], line: [10, 11, 12, 13, 14, ...(done ? [7, 8, 9] : [])], speaker: 'K', mood: done ? 'happy' : 'calm', say: `${back}切下「${t}」，是回文。已切的块：${now}。${done ? '整个字符串切完了，记录这个方案。' : `接着从第 ${j + 1} 个字符继续切。`}` })
      if (!done) dfs(j + 1)
      path.pop()
      S.leave()
    }
  }
  dfs(0)
  snap({ ...S.view('add'), vars: [], line: [17], speaker: 'K', mood: 'happy', say: `所有切法都试完了，一共 ${S.answers.length} 种方案。答案 = ${J(S.answers.map((a) => a.split('|')))}。` })
  return steps
}
