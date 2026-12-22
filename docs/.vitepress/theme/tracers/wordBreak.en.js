// (English narration)
// Leetcode 139 · Word Break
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
  if (!s) return only([], 'Please enter a non-empty string s.')
  if (s.length > 14) return only([], 's has at most 14 characters.')
  if (!words.length) return only([], 'Please enter the dictionary words, separated by commas, such as leet,code.')
  const set = new Set(words)
  const n = s.length
  const dp = Array(n + 1).fill('')
  dp[0] = '✓'
  const { steps, snap } = makeRecorder([])
  const chars = ['·', ...s.split('')]
  const T = (marks, smarks, notes) => ({ cols: Array.from({ length: n + 1 }, (_, i) => i), rows: [{ label: 's', cells: chars, marks: smarks }, { label: 'dp', cells: [...dp], marks, notes }] })
  const done = { 0: 'add' }
  snap({ cells: [], table: T(done, {}), vars: [], line: [3, 4, 5, 6], speaker: 'K', say: `Dictionary: ${words.join(', ')}. dp[i] means “can the first i characters of s (${s}) be cut into dictionary words”. The empty string certainly can, so dp[0] = ✓.` })
  for (let i = 1; i <= n; i++) {
    let hit = -1
    const tried = []
    for (let j = 0; j < i; j++) {
      if (dp[j] === '✓') {
        tried.push(`dp[${j}]=✓ and ${s.slice(j, i)}${set.has(s.slice(j, i)) ? ' is in the dictionary' : ' is not in the dictionary'}`)
        if (set.has(s.slice(j, i))) { hit = j; break }
      }
    }
    dp[i] = hit >= 0 ? '✓' : '✗'
    const sm = {}
    if (hit >= 0) for (let k = hit + 1; k <= i; k++) sm[k] = 'add'
    const mk = { ...done, [i]: 'probe' }
    if (hit >= 0) mk[hit] = 'warn'
    const why = tried.length ? `Try the cut points: ${tried.join('; ')}. ` : 'No earlier position can be cut (every dp[j] is ✗), so this one cannot be either. '
    snap({ cells: [], table: T(mk, sm, hit >= 0 ? { [hit]: 'cut here' } : {}), vars: [{ name: 'i', value: i }], line: [7, 8, 9, 10, 11], speaker: 'K', mood: hit >= 0 ? 'happy' : 'calm', say: `Look at the first ${i} characters “${s.slice(0, i)}”. ${why}So dp[${i}] = ${dp[i]}.` })
    if (hit >= 0) done[i] = 'add'
    else done[i] = 'drop'
  }
  const ok = dp[n] === '✓'
  snap({ cells: [], table: T({ ...done, [n]: ok ? 'add' : 'conflict' }, {}), vars: [], line: [12], speaker: 'K', mood: ok ? 'happy' : 'surprised', say: `The last cell is dp[${n}] = ${dp[n]}, so the whole string ${ok ? 'can' : 'cannot'} be cut. Answer = ${ok}.` })
  return steps
}
