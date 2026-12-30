// Leetcode 299 · 猜数字游戏
// 故事：位置和数字都对算「公牛」，数字对位置错算「母牛」。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def getHint(self, secret: str, guess: str) -> str:
        bulls = 0
        s, g = Counter(), Counter()
        for x, y in zip(secret, guess):
            if x == y:
                bulls += 1
            else:
                s[x] += 1
                g[y] += 1
        cows = sum((s & g).values())
        return f"{bulls}A{cows}B"
`

export function trace({ secret = '', guess = '' } = {}) {
  secret = String(secret)
  guess = String(guess)
  if (!/^\d{1,8}$/.test(secret) || !/^\d{1,8}$/.test(guess) || secret.length !== guess.length) return only([], T('请输入长度相同的两个数字串，最多 8 位。', 'Enter two digit strings of equal length, at most 8.'))
  const { steps, snap } = makeRecorder([])
  const marks = {}
  const s = new Map()
  const g = new Map()
  let bulls = 0
  const table = () => ({ cols: [...secret].map((_, i) => i), rows: [{ label: 'secret', cells: [...secret], marks: { ...marks } }, { label: 'guess', cells: [...guess], marks: { ...marks } }] })
  const S = (o) => snap({ cells: [], table: table(), vars: [{ name: 'bulls', value: bulls }, { name: 's', kind: 'map', value: [...s] }, { name: 'g', kind: 'map', value: [...g] }], ...o })
  S({ line: [3, 4], speaker: 'K', say: T('先找公牛；对不上的位置，两边的数字分别计数。', 'Find bulls first; count the digits of the mismatched positions on each side.') })
  for (let i = 0; i < secret.length; i++) {
    const x = secret[i]
    const y = guess[i]
    if (x === y) {
      bulls++
      marks[i] = 'add'
      S({ line: [6, 7], speaker: 'K', mood: 'happy', say: T(`第 ${i} 位都是 ${x}：一头公牛。`, `Position ${i} is ${x} on both: one bull.`) })
    } else {
      s.set(x, (s.get(x) || 0) + 1)
      g.set(y, (g.get(y) || 0) + 1)
      marks[i] = 'probe'
      S({ line: [8, 9, 10], speaker: 'K', say: T(`第 ${i} 位 ${x} 和 ${y} 不同，各记一笔。`, `Position ${i}: ${x} and ${y} differ; count each.`) })
    }
  }
  let cows = 0
  for (const [d, c] of s) cows += Math.min(c, g.get(d) || 0)
  S({ line: 11, speaker: 'K', say: T(`每个数字能配对的母牛数，取两边次数较少的：共 ${cows}。`, `For each digit, cows are the smaller of the two counts: ${cows} in total.`) })
  S({ line: 12, speaker: 'K', mood: 'happy', say: T(`报出提示。答案 = ${bulls}A${cows}B。`, `Give the hint. Answer = ${bulls}A${cows}B.`) })
  return steps
}
