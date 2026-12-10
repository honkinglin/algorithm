// Leetcode 2055 · 蜡烛之间的盘子
// 故事：长桌子。先记「到这里一共多少盘子」，再记每个位置「往左最近的蜡烛」和「往右最近的蜡烛」。
// 查询 [start, end]：左蜡烛 = 从 start 往右第一支，右蜡烛 = 从 end 往左第一支，两支蜡烛之间的盘子 = 前缀和相减。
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
  if (!cells.length) return only(cells, '请输入由 * 和 | 组成的字符串。')
  const qs = pairUp(queries).slice(0, 3)
  if (!qs.length) return only(cells, '请输入查询，每两个数是一组 start, end，例如 2,5,5,9。')
  const n = cells.length
  if (qs.some(([l, r]) => !(l >= 0 && l <= r && r < n))) return only(cells, `每个查询要满足 0 ≤ start ≤ end ≤ ${n - 1}。`)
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
  S({ line: [3, 4, 5, 6], marks: base, say: '准备：「*」是盘子，「|」是蜡烛。先建三张表：盘子的前缀和、每个位置往左最近的蜡烛、往右最近的蜡烛。' })
  cells.forEach((c, i) => {
    pre.push(pre[i] + (c === '*' ? 1 : 0))
    S({
      line: c === '*' ? [7, 8, 9] : [7, 8, 10, 11], right: i, marks: base, speaker: 'R',
      say: c === '*' ? `下标 ${i} 是盘子，到这里一共 ${pre[i + 1]} 个盘子。` : `下标 ${i} 是蜡烛，盘子数不变，还是 ${pre[i + 1]}。`,
    })
  })
  let last = -1
  cells.forEach((c, i) => { if (c === '|') last = i; lc[i] = last })
  showLc = true
  S({ line: [12, 13, 14, 15, 16], marks: base, speaker: 'N', say: `从左往右扫，记下每个位置往左最近的蜡烛：left_candle = ${show(lc)}（-1 表示没有）。` })
  last = -1
  for (let i = n - 1; i >= 0; i--) { if (cells[i] === '|') last = i; rc[i] = last }
  showRc = true
  S({ line: [17, 18, 19, 20, 21], marks: base, speaker: 'N', say: `再从右往左扫，记下每个位置往右最近的蜡烛：right_candle = ${show(rc)}。` })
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
        ? `查询 [${a}, ${b}]：从 ${a} 往右第一支蜡烛在 ${l}，从 ${b} 往左第一支在 ${r}。盘子数 = prefix_sum[${r}] − prefix_sum[${l}] = ${pre[r]} − ${pre[l]} = ${v}。`
        : `查询 [${a}, ${b}]：找不到两支把盘子夹住的蜡烛（左 ${l}，右 ${r}），答案是 0。`,
    })
  }
  S({ line: 30, marks: base, say: `所有查询都答完了，答案 = ${show(ans)}。` })
  return steps
}
