// Leetcode 17 · 电话号码的字母组合
// 故事：老式手机按键，每按一个数字，就从它的字母里选一个，把所有选法都试一遍。
import { makeRecorder, only } from './_kit.js'
import { makeSearch, J } from './_backtrack.js'

export const code = `class Solution:
    def letterCombinations(self, digits: str) -> List[str]:
        MAPPING = ['', '', 'abc', 'def', 'ghi', 'jkl', 'mno', 'pqrs', 'tuv', 'wxyz']
        n = len(digits)
        if not n:
            return []
        ans = []
        path = [''] * n
        def dfs(i):
            if i == n:
                ans.append(''.join(path))
                return
            for c in MAPPING[int(digits[i])]:
                path[i] = c
                dfs(i + 1)
        dfs(0)
        return ans
`
const MAPPING = ['', '', 'abc', 'def', 'ghi', 'jkl', 'mno', 'pqrs', 'tuv', 'wxyz']

export function trace({ digits = '' } = {}) {
  const d = String(digits)
  const { steps, snap } = makeRecorder([])
  if (!d) {
    snap({ cells: [], vars: [], line: [5, 6], speaker: 'K', mood: 'calm', say: '没有按任何数字，没有字母组合，直接返回空列表。答案 = []。' })
    return steps
  }
  if (!/^[2-9]+$/.test(d)) return only([], '只能输入数字 2 到 9。')
  if (d.length > 2) return only([], '最多输入 2 个数字（组合太多画不下）。')
  const S = makeSearch()
  const path = []
  const n = d.length
  snap({ ...S.view(), vars: [], line: [4, 5, 7, 8], speaker: 'K', say: `按键：${[...d].map((x) => `${x} → ${MAPPING[x]}`).join('，')}。每按一个数字，就从它的字母里选一个；树的每一层是一个数字，每个分叉是一个字母。要把所有选法都走一遍。` })
  function dfs(i) {
    for (const c of MAPPING[d[i]]) {
      path[i] = c
      const back = S.enter(c)
      const now = path.slice(0, i + 1).join('')
      if (i + 1 === n) {
        S.record(now)
        snap({ ...S.view(), vars: [{ name: 'path', value: now }], line: [9, 10, 11, 13, 14], speaker: 'K', mood: 'happy', say: `${back}第 ${i + 1} 个数字 ${d[i]} 选「${c}」，路径是 ${now}，每个数字都选完了：记录答案 ${now}。` })
      } else {
        snap({ ...S.view(), vars: [{ name: 'path', value: now }], line: [13, 14, 15], speaker: 'K', say: `${back}第 ${i + 1} 个数字 ${d[i]} 选「${c}」，路径是 ${now}。继续处理下一个数字 ${d[i + 1]}。` })
        dfs(i + 1)
      }
      S.leave()
    }
  }
  dfs(0)
  snap({ ...S.view('add'), vars: [], line: [16, 17], speaker: 'K', mood: 'happy', say: `所有选法都走完了，一共 ${S.answers.length} 个组合。答案 = ${J(S.answers)}。` })
  return steps
}
