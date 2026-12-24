// Leetcode 1923 · 最长公共子路径
// 故事：大家都走过的最长一段连续路：二分长度，再取每个人路径片段的交集。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def longestCommonSubpath(self, n: int, paths: List[List[int]]) -> int:
        def common(L):
            shared = None
            for p in paths:
                pieces = {tuple(p[i:i + L]) for i in range(len(p) - L + 1)}
                shared = pieces if shared is None else shared & pieces
                if not shared:
                    return False
            return True
        lo, hi = 0, min(map(len, paths))
        while lo < hi:
            mid = (lo + hi + 1) // 2
            if common(mid):
                lo = mid
            else:
                hi = mid - 1
        return lo
`

const parse = (v) => (Array.isArray(v) ? v : String(v ?? '').split(/[;；]/).map((r) => (r.match(/\d+/g) || []).map(Number)).filter((r) => r.length))

export function trace({ n = 1, paths = [] } = {}) {
  const P = parse(paths)
  if (P.length < 2 || P.length > 4 || P.some((p) => !p.length || p.length > 8 || p.some((x) => x < 0 || x >= n))) return only([], T('paths 写成 0,1,2;2,3,4（2 到 4 条，每条最多 8 个城市），城市编号小于 n。', 'Write paths like 0,1,2;2,3,4 (2 to 4 of them, at most 8 cities each) with city ids below n.'))
  const { steps, snap } = makeRecorder([])
  let lo = 0
  let hi = Math.min(...P.map((p) => p.length))
  let shared = null
  const S = (at, o) => snap({
    cells: [],
    table: { cols: [T('路径', 'path')], rows: P.map((p, i) => ({ label: String(i), cells: [p.join(' ')], marks: at === i ? { 0: 'probe' } : {} })) },
    stack: { type: 'queue', items: shared ? [...shared].slice(0, 5).concat(shared.size > 5 ? [`+${shared.size - 5}`] : []) : [], label: T('大家都有', 'shared') },
    vars: [{ name: 'lo, hi', value: `${lo}, ${hi}` }],
    ...o,
  })
  S(null, { line: 11, speaker: 'K', say: T('如果有长度 L 的公共段，更短的也一定有，所以二分 L。', 'If a common stretch of length L exists, so do shorter ones, so binary search L.') })
  while (lo < hi) {
    const mid = (lo + hi + 1) >> 1
    shared = null
    S(null, { line: [12, 13, 14], speaker: 'K', say: T(`试长度 ${mid}。`, `Try length ${mid}.`) })
    let ok = true
    for (let i = 0; i < P.length; i++) {
      const pieces = new Set(Array.from({ length: P[i].length - mid + 1 }, (_, k) => P[i].slice(k, k + mid).join('-')))
      shared = shared === null ? pieces : new Set([...shared].filter((x) => pieces.has(x)))
      S(i, { line: [5, 6, 7], speaker: 'K', say: T(`路径 ${i} 的长 ${mid} 片段和前面取交集，还剩 ${shared.size} 段。`, `Intersect the length-${mid} pieces of path ${i}: ${shared.size} remain.`) })
      if (!shared.size) { ok = false; break }
    }
    if (ok) lo = mid
    else hi = mid - 1
    S(null, { line: ok ? [15] : [16, 17], speaker: 'K', say: ok ? T(`长度 ${mid} 可行，lo = ${lo}。`, `Length ${mid} works, so lo = ${lo}.`) : T(`长度 ${mid} 不行，hi = ${hi}。`, `Length ${mid} fails, so hi = ${hi}.`) })
  }
  shared = null
  S(null, { line: 18, speaker: 'K', mood: 'happy', say: T(`lo 和 hi 相遇。答案 = ${lo}。`, `lo and hi meet. Answer = ${lo}.`) })
  return steps
}
