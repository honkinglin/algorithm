// Leetcode 13 · 罗马数字转整数
// 故事：收银员数钱：小面额排在大面额前面，表示要从总数里扣掉。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def romanToInt(self, s: str) -> int:
        value = {'I': 1, 'V': 5, 'X': 10, 'L': 50, 'C': 100, 'D': 500, 'M': 1000}
        total = 0
        for i, c in enumerate(s):
            if i + 1 < len(s) and value[c] < value[s[i + 1]]:
                total -= value[c]
            else:
                total += value[c]
        return total
`

const V = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 }

export function trace({ s = '' } = {}) {
  s = String(s).toUpperCase()
  if (!/^[IVXLCDM]{1,15}$/.test(s)) return only([], T('请输入 1 到 15 个罗马字母（I V X L C D M）。', 'Enter 1 to 15 Roman letters (I V X L C D M).'))
  const cells = s.split('')
  const { steps, snap } = makeRecorder(cells)
  let total = 0
  const S = (marks, o) => snap({ cells, marks, vars: [{ name: 'total', value: String(total) }], ...o })
  S({}, { line: [3, 4], speaker: 'K', say: T('从左到右数。平时加上，如果右边那个更大，就减掉自己。', 'Count from the left. Usually add; if the next letter is bigger, subtract.') })
  cells.forEach((c, i) => {
    const minus = i + 1 < cells.length && V[c] < V[cells[i + 1]]
    total += minus ? -V[c] : V[c]
    S(minus ? { [i]: 'warn', [i + 1]: 'ext' } : { [i]: 'add' }, { line: minus ? [6, 7] : [8, 9], speaker: 'K', mood: minus ? 'surprised' : 'calm', say: minus ? T(`${c}（${V[c]}）比右边的 ${cells[i + 1]} 小，减掉它，总数 ${total}。`, `${c} (${V[c]}) is smaller than the ${cells[i + 1]} after it, so subtract: total ${total}.`) : T(`加上 ${c}（${V[c]}），总数 ${total}。`, `Add ${c} (${V[c]}): total ${total}.`) })
  })
  S({}, { line: 10, speaker: 'K', mood: 'happy', say: T(`数完了。答案 = ${total}。`, `Done counting. Answer = ${total}.`) })
  return steps
}
