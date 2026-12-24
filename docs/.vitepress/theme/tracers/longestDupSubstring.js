// Leetcode 1044 · 最长重复子串
// 故事：长度能重复到 L，那么更短的一定也能：于是二分长度。
import { makeRecorder, only, win } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def longestDupSubstring(self, s: str) -> str:
        def dup(L):
            seen = set()
            for i in range(len(s) - L + 1):
                piece = s[i:i + L]
                if piece in seen:
                    return piece
                seen.add(piece)
            return ''
        lo, hi, best = 1, len(s) - 1, ''
        while lo <= hi:
            mid = (lo + hi) // 2
            found = dup(mid)
            if found:
                best, lo = found, mid + 1
            else:
                hi = mid - 1
        return best
`

export function trace({ s = '' } = {}) {
  if (!/^[a-z]{2,12}$/.test(s)) return only([], T('请输入 2 到 12 个小写字母。', 'Enter 2 to 12 lowercase letters.'))
  const { steps, snap } = makeRecorder(s.split(''))
  let lo = 1
  let hi = s.length - 1
  let best = ''
  const S = (i, L, o) => snap({ left: i, right: i === null ? null : i + L - 1, window: i === null ? null : win(i, i + L - 1), vars: [{ name: 'lo, hi', value: `${lo}, ${hi}` }, { name: 'best', value: best || '-' }], ...o })
  S(null, 0, { line: 11, speaker: 'K', say: T('二分重复子串的长度，对每个长度扫一遍看有没有两段一样的。', 'Binary search the length of the repeated substring; for each length scan for two equal pieces.') })
  while (lo <= hi) {
    const mid = (lo + hi) >> 1
    S(null, 0, { line: [12, 13, 14], speaker: 'K', say: T(`试长度 ${mid}。`, `Try length ${mid}.`) })
    const seen = new Set()
    let found = ''
    for (let i = 0; i + mid <= s.length; i++) {
      const piece = s.slice(i, i + mid)
      if (seen.has(piece)) {
        found = piece
        S(i, mid, { line: [7, 8], speaker: 'K', mood: 'happy', say: T(`"${piece}" 第二次出现，长度 ${mid} 可行。`, `"${piece}" shows up a second time, so length ${mid} works.`) })
        break
      }
      seen.add(piece)
      S(i, mid, { line: [5, 6, 9], speaker: 'K', say: T(`记下 "${piece}"。`, `Remember "${piece}".`) })
    }
    if (found) { best = found; lo = mid + 1 } else hi = mid - 1
    S(null, 0, { line: found ? [15, 16] : [17, 18], speaker: 'K', say: found ? T(`可行，试更长的：lo = ${lo}。`, `It works, so try longer: lo = ${lo}.`) : T(`长度 ${mid} 没有重复，试更短的：hi = ${hi}。`, `No repeat of length ${mid}; try shorter: hi = ${hi}.`) })
  }
  S(null, 0, { line: 19, speaker: 'K', mood: 'happy', say: best ? T(`最长的重复子串。答案 = ${best}。`, `The longest repeated substring. Answer = ${best}.`) : T('没有任何重复。答案 = ""。', 'Nothing repeats. Answer = "".') })
  return steps
}
