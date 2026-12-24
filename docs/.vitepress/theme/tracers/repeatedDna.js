// Leetcode 187 · 重复的DNA序列
// 故事：拿一个固定宽度的框在基因链上滑，看过的片段记下来。
import { makeRecorder, only, win } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def findRepeatedDnaSequences(self, s: str) -> List[str]:
        seen, repeated = set(), []
        for i in range(len(s) - 9):
            piece = s[i:i + 10]
            if piece in seen:
                if piece not in repeated:
                    repeated.append(piece)
            else:
                seen.add(piece)
        return repeated
`

export function trace({ s = '' } = {}) {
  if (!/^[ACGT]{1,22}$/.test(s)) return only([], T('请输入 1 到 22 个 A、C、G、T。', 'Enter 1 to 22 characters from A, C, G and T.'))
  const { steps, snap } = makeRecorder(s.split(''))
  const seen = new Set()
  const repeated = []
  const S = (i, o) => snap({ left: i, right: i === null ? null : i + 9, window: i === null ? null : win(i, i + 9), vars: [{ name: 'seen', value: seen.size }, { name: 'repeated', value: repeated.join(' ') || '-' }], ...o })
  S(null, { line: 3, speaker: 'K', say: T('框宽 10。seen 记见过的片段，repeated 记重复过的。', 'The frame is 10 wide. seen keeps the pieces seen, repeated the ones seen twice.') })
  for (let i = 0; i + 10 <= s.length; i++) {
    const piece = s.slice(i, i + 10)
    if (seen.has(piece)) {
      const fresh = !repeated.includes(piece)
      if (fresh) repeated.push(piece)
      S(i, { line: [6, 7, 8], speaker: 'K', mood: 'happy', say: fresh ? T(`${piece} 以前见过，记为重复。`, `${piece} was seen before, so record it.`) : T(`${piece} 又出现了，已经记过。`, `${piece} appears again; already recorded.`) })
    } else {
      seen.add(piece)
      S(i, { line: [5, 9, 10], speaker: 'K', say: T(`${piece} 是新片段，记下。`, `${piece} is new; remember it.`) })
    }
  }
  const out = JSON.stringify(repeated)
  S(null, { line: 11, speaker: 'K', mood: 'happy', say: T(`扫描完了。答案 = ${out}。`, `The scan is done. Answer = ${out}.`) })
  return steps
}
