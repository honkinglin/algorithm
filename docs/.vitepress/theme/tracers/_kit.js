// tracer 共用的小工具
import { T } from './_lang.js'

// 记录器：snap() 每调用一次就记一步。left / right 会变成小L / 小R 的站位。
export function makeRecorder(cells) {
  const steps = []
  function snap({ left = null, right = null, moodL = 'calm', moodR = 'calm', best = null, ...rest }) {
    const pointers = []
    if (cells.length) {
      if (left !== null) pointers.push({ name: 'L', index: left, mood: moodL })
      if (right !== null) pointers.push({ name: 'R', index: right, mood: moodR })
    }
    steps.push({ cells, marks: {}, window: null, vars: [], best: best && [...best], pointers, ...rest })
  }
  return { steps, snap }
}

// 闭区间窗口，空窗口返回 null
export const win = (l, r) => (r >= l ? [l, r] : null)

// 输入不合法时，只返回一步提示
export const only = (cells, say) => [
  { cells, marks: {}, window: null, best: null, pointers: [], vars: [], line: [], say: `⚠️ ${say}` },
]

// 把 [l, r] 里满足条件的下标都标成同一种状态
export function markWhere(cells, l, r, pred, kind, marks = {}) {
  for (let i = Math.max(l, 0); i <= r; i++) if (pred(cells[i], i)) marks[i] = kind
  return marks
}

export const arr = (a) => `[${a.join(',')}]`

// 刷新纪录 / 没刷新时的统一说法
export const recordText = (len, rec, best) =>
  rec
    ? T(`长度 ${len}，刷新纪录 🎉`, `Length ${len}, a new record 🎉`)
    : T(`长度 ${len}，没超过纪录 ${best}。`, `Length ${len}, not above the record ${best}.`)
