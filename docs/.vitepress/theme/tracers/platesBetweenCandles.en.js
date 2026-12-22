// (English narration)
// Leetcode 2055 · Plates Between Candles
import { makeRecorder, only } from './_kit.js'
import { pairUp } from './rangeSum.js'

export const code = `class Solution:
    def platesBetweenCandles(self, s: str, queries: List[List[int]]) -> List[int]:
        n = len(s)
        prefix_sum = [0] * (n + 1)
        left_candle = [-1] * n
        right_candle = [-1] * n
        for i in range(n):
            if s[i] == '*':
                prefix_sum[i + 1] = prefix_sum[i] + 1
            else:
                prefix_sum[i + 1] = prefix_sum[i]
        last = -1
        for i in range(n):
            if s[i] == '|':
                last = i
            left_candle[i] = last
        last = -1
        for i in range(n - 1, -1, -1):
            if s[i] == '|':
                last = i
            right_candle[i] = last
        result = []
        for start, end in queries:
            l = right_candle[start]
            r = left_candle[end]
            if l != -1 and r != -1 and l < r:
                result.append(prefix_sum[r] - prefix_sum[l])
            else:
                result.append(0)
        return result
`

const show = (a) => `[${a.join(',')}]`

export function trace({ s = '', queries = [] } = {}) {
  const cells = [...String(s)].filter((c) => c === '*' || c === '|')
  if (!cells.length) return only(cells, 'Please enter a string made of * and |.')
  const qs = pairUp(queries).slice(0, 3)
  if (!qs.length) return only(cells, 'Please enter queries, two numbers per group (start, end), e.g. 2,5,5,9.')
  const n = cells.length
  if (qs.some(([l, r]) => !(l >= 0 && l <= r && r < n))) return only(cells, `Every query needs 0 ≤ start ≤ end ≤ ${n - 1}.`)
  const { steps, snap } = makeRecorder(cells)
  const pre = [0]
  const lc = Array(n).fill(-1)
  const rc = Array(n).fill(-1)
  let showLc = false
  let showRc = false
  const base = {}
  cells.forEach((c, i) => { base[i] = c === '*' ? 'add' : 'warn' })
  const S = (o) =>
    snap({
      vars: [
        { name: 'prefix_sum', value: show(pre) },
        ...(showLc ? [{ name: 'left_candle', value: show(lc) }] : []),
        ...(showRc ? [{ name: 'right_candle', value: show(rc) }] : []),
      ],
      ...o,
    })
  S({ line: [3, 4, 5, 6], marks: base, say: 'Setup: “*” is a plate and “|” a candle. First build three tables: prefix sum of plates, nearest candle to the left of each position, nearest candle to the right.' })
  cells.forEach((c, i) => {
    pre.push(pre[i] + (c === '*' ? 1 : 0))
    S({
      line: c === '*' ? [7, 8, 9] : [7, 8, 10, 11], right: i, marks: base, speaker: 'R',
      say: c === '*' ? `Index ${i} is a plate; ${pre[i + 1]} plate(s) so far.` : `Index ${i} is a candle; the plate count stays ${pre[i + 1]}.`,
    })
  })
  let last = -1
  cells.forEach((c, i) => { if (c === '|') last = i; lc[i] = last })
  showLc = true
  S({ line: [12, 13, 14, 15, 16], marks: base, speaker: 'N', say: `Scan left to right, noting the nearest candle at or before each position: left_candle = ${show(lc)} (-1 means none).` })
  last = -1
  for (let i = n - 1; i >= 0; i--) { if (cells[i] === '|') last = i; rc[i] = last }
  showRc = true
  S({ line: [17, 18, 19, 20, 21], marks: base, speaker: 'N', say: `Then scan right to left, noting the nearest candle at or after each position: right_candle = ${show(rc)}.` })
  const ans = []
  for (const [a, b] of qs) {
    const l = rc[a]
    const r = lc[b]
    const ok = l !== -1 && r !== -1 && l < r
    const v = ok ? pre[r] - pre[l] : 0
    ans.push(v)
    S({
      line: ok ? [23, 24, 25, 26, 27] : [23, 24, 25, 26, 28, 29], window: [a, b], marks: base,
      ...(ok ? { left: l, right: r, moodL: 'happy', moodR: 'happy' } : {}),
      speaker: ok ? 'L' : 'N',
      say: ok
        ? `Query [${a}, ${b}]: the first candle from ${a} rightwards is at ${l}, the first from ${b} leftwards at ${r}. Plates = prefix_sum[${r}] − prefix_sum[${l}] = ${pre[r]} − ${pre[l]} = ${v}.`
        : `Query [${a}, ${b}]: there are no two candles enclosing plates (left ${l}, right ${r}), so this one is 0.`,
    })
  }
  S({ line: 30, marks: base, say: `All queries are answered. Answer = ${show(ans)}.` })
  return steps
}
