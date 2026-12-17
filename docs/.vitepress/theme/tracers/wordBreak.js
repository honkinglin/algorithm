// Leetcode 139 · 单词拆分
// 故事：一边往后读字符串，一边问「走到这里，前面这一段能不能被切开？」
import { makeRecorder, only } from './_kit.js'

export const code = `class Solution:
    def wordBreak(self, s: str, wordDict: List[str]) -> bool:
        words = set(wordDict)
        n = len(s)
        dp = [False] * (n + 1)
        dp[0] = True
        for i in range(1, n + 1):
            for j in range(i):
                if dp[j] and s[j:i] in words:
                    dp[i] = True
                    break
        return dp[n]
`

export function trace({ s = '', wordDict = [] } = {}) {
  const words = (Array.isArray(wordDict) ? wordDict : String(wordDict).split(/[\s,，]+/)).filter(Boolean)
  if (!s) return only([], '请输入一个非空字符串 s。')
  if (s.length > 14) return only([], 's 最多 14 个字符。')
  if (!words.length) return only([], '请输入字典里的单词，用逗号隔开，如 leet,code。')
  const set = new Set(words)
  const n = s.length
  const dp = Array(n + 1).fill('')
  dp[0] = '✓'
  const { steps, snap } = makeRecorder([])
  const chars = ['·', ...s.split('')]
  const T = (marks, smarks, notes) => ({ cols: Array.from({ length: n + 1 }, (_, i) => i), rows: [{ label: 's', cells: chars, marks: smarks }, { label: 'dp', cells: [...dp], marks, notes }] })
  const done = { 0: 'add' }
  snap({ cells: [], table: T(done, {}), vars: [], line: [3, 4, 5, 6], speaker: 'K', say: `字典：${words.join('、')}。dp[i] 表示「s 的前 i 个字符（${s}）能不能被切成字典里的单词」。空串当然能切，所以 dp[0] = ✓。` })
  for (let i = 1; i <= n; i++) {
    let hit = -1
    const tried = []
    for (let j = 0; j < i; j++) {
      if (dp[j] === '✓') {
        tried.push(`dp[${j}]=✓ 且 ${s.slice(j, i)}${set.has(s.slice(j, i)) ? ' 在字典里' : ' 不在字典里'}`)
        if (set.has(s.slice(j, i))) { hit = j; break }
      }
    }
    dp[i] = hit >= 0 ? '✓' : '✗'
    const sm = {}
    if (hit >= 0) for (let k = hit + 1; k <= i; k++) sm[k] = 'add'
    const mk = { ...done, [i]: 'probe' }
    if (hit >= 0) mk[hit] = 'warn'
    const why = tried.length ? `试切分点：${tried.join('；')}。` : '前面没有一个能切开的位置（dp[j] 都是 ✗），这里不可能切开。'
    snap({ cells: [], table: T(mk, sm, hit >= 0 ? { [hit]: '切这里' } : {}), vars: [{ name: 'i', value: i }], line: [7, 8, 9, 10, 11], speaker: 'K', mood: hit >= 0 ? 'happy' : 'calm', say: `看前 ${i} 个字符「${s.slice(0, i)}」。${why}所以 dp[${i}] = ${dp[i]}。` })
    if (hit >= 0) done[i] = 'add'
    else done[i] = 'drop'
  }
  const ok = dp[n] === '✓'
  snap({ cells: [], table: T({ ...done, [n]: ok ? 'add' : 'conflict' }, {}), vars: [], line: [12], speaker: 'K', mood: ok ? 'happy' : 'surprised', say: `最后一格 dp[${n}] = ${dp[n]}，整个字符串${ok ? '可以' : '不能'}被切开。答案 = ${ok}。` })
  return steps
}
