// 二分答案共用：区间 [lo, hi] 里猜 mid，用 probe(mid) 判断可不可行
// mode 'min'：求最小可行值（可行就记下来，往小找）；'max'：求最大可行值（可行就记下来，往大找）
// 所有这类题的 Python 代码都排成同一个版式：
//   3 left, right = ...   4 ans = ...   5 while   6 mid   7 total = 0   8 for
//   9 total += ...   10 if   11 ans = mid   12 right/left 更新   13 else   14 left/right 更新   15 return
import { T } from './_lang.js'
import { makeRecorder } from './_kit.js'

export function runAnswer({ cells, lo, hi, mode, probe, intro, badNote, ans0, ansName = 'ans' }) {
  const { steps, snap } = makeRecorder(cells)
  let left = lo
  let right = hi
  let ans = ans0 ?? (mode === 'min' ? hi : 0)
  const V = (mid = null, total = null) => [
    { name: 'left', value: left }, { name: 'right', value: right }, { name: ansName, value: ans },
    ...(mid !== null ? [{ name: 'mid', value: mid }, { name: 'total', value: total }] : []),
  ]
  const S = (o) => snap({ vars: V(o.mid ?? null, o.total ?? null), ...o })
  const allMarks = (kind) => Object.fromEntries(cells.map((_, i) => [i, kind]))

  S({ line: [3, 4], speaker: 'N', say: intro })
  while (left <= right) {
    const mid = Math.floor((left + right) / 2)
    const r = probe(mid)
    if (r.ok) {
      const next = mode === 'min' ? T(`再试更小的：right = ${mid - 1}`, `Try smaller: right = ${mid - 1}`) : T(`再试更大的：left = ${mid + 1}`, `Try bigger: left = ${mid + 1}`)
      S({
        line: [5, 6, 7, 8, 9, 10, 11, 12], mid, total: r.total, marks: allMarks('probe'), speaker: 'R',
        say: T(`试 ${mid}：${r.calc}，${r.cmp}，满足条件。记下 ${ansName} = ${mid}，${next}。`, `Try ${mid}: ${r.calc}, ${r.cmp}, it works. Record ${ansName} = ${mid}. ${next}.`),
      })
      ans = mid
      if (mode === 'min') right = mid - 1
      else left = mid + 1
    } else {
      const next = mode === 'min' ? `left = ${mid + 1}` : `right = ${mid - 1}`
      S({
        line: [5, 6, 7, 8, 9, 10, 13, 14], mid, total: r.total, marks: allMarks('drop'), speaker: 'L',
        say: T(`试 ${mid}：${r.calc}，${r.cmp}，不满足。${badNote}：${next}。`, `Try ${mid}: ${r.calc}, ${r.cmp}, it fails. ${badNote}: ${next}.`),
      })
      if (mode === 'min') left = mid + 1
      else right = mid - 1
    }
  }
  S({ line: 15, speaker: 'N', mood: 'happy', say: T(`区间空了：记下来的 ${ansName} 就是答案。答案 = ${ans}。`, `The range is empty: the recorded ${ansName} is the result. Answer = ${ans}.`) })
  return steps
}
