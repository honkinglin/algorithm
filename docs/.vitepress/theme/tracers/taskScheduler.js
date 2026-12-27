// Leetcode 621 · 任务调度器
// 故事：出现最多的任务先占好位置，搭出几排架子，别的任务往空格里填。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def leastInterval(self, tasks: List[str], n: int) -> int:
        count = Counter(tasks)
        most = max(count.values())
        tied = sum(1 for v in count.values() if v == most)
        return max(len(tasks), (most - 1) * (n + 1) + tied)
`

export function trace({ tasks = '', n = 0 } = {}) {
  const list = Array.isArray(tasks) ? tasks : String(tasks).toUpperCase().replace(/[^A-Z]/g, '').split('')
  if (!list.length || list.length > 12 || !Number.isInteger(n) || n < 0 || n > 4) return only([], T('tasks 是 1 到 12 个大写字母，n 是 0 到 4。', 'tasks is 1 to 12 capital letters and n is 0 to 4.'))
  const { steps, snap } = makeRecorder([])
  const count = new Map()
  for (const t of list) count.set(t, (count.get(t) || 0) + 1)
  const order = [...count].sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1))
  const most = order[0][1]
  const tied = order.filter((e) => e[1] === most).length
  const frame = (most - 1) * (n + 1) + tied
  const ans = Math.max(list.length, frame)
  // 一排一排地摆：最多的任务各占一列，其余按列依次填进前 most-1 排，放不下的接在每排后面
  const rows = Array.from({ length: most }, () => [])
  const S = (hot, o) => snap({ cells: [], table: { cols: Array.from({ length: Math.max(n + 1, tied, ...rows.map((r) => r.length)) }, (_, i) => i), rows: rows.map((r, i) => ({ label: String(i + 1), cells: Array.from({ length: Math.max(n + 1, tied, ...rows.map((x) => x.length)) }, (_, j) => r[j] ?? '-'), marks: Object.fromEntries(r.map((v, j) => [j, v === hot ? 'probe' : v === '-' ? null : 'add']).filter((e) => e[1])) })) }, vars: [{ name: 'n', value: n }], ...o })
  snap({ cells: list, line: [3], speaker: 'K', say: T(`先数每种任务几个。同种任务之间至少隔 ${n} 格。`, `Count each kind first. Equal tasks must be at least ${n} slot${n === 1 ? '' : 's'} apart.`) })
  for (const [t] of order.slice(0, tied)) rows.forEach((r) => r.push(t))
  S(order[0][0], { line: [4, 5], speaker: 'K', say: T(`最多的任务出现 ${most} 次，有 ${tied} 种这么多，让它们排在每一排的开头。`, `The most frequent kind appears ${most} time${most === 1 ? '' : 's'} and ${tied} kind${tied === 1 ? '' : 's'} tie, so put them at the start of each row.`) })
  let at = 0
  for (const [t, c] of order.slice(tied)) {
    for (let k = 0; k < c; k++) {
      // 按列轮流填前 most-1 排；每种任务少于 most 个，所以不会在同一排出现两次
      rows[at % (most - 1)].push(t)
      at++
    }
    S(t, { line: [6], speaker: 'K', say: T(`把 ${c} 个 ${t} 分到不同的排里。`, `Spread the ${c} ${t} task${c === 1 ? '' : 's'} over different rows.`) })
  }
  const idle = ans - list.length
  S(null, { line: 6, speaker: 'K', mood: 'happy', say: idle ? T(`除最后一排外，每排至少占 ${n + 1} 格，还要空等 ${idle} 格。答案 = ${ans}。`, `Every row but the last takes at least ${n + 1} slots, leaving ${idle} idle. Answer = ${ans}.`) : T(`任务够多，不需要空等，总时间就是任务个数。答案 = ${ans}。`, `There are enough tasks to avoid idling, so the time is the task count. Answer = ${ans}.`) })
  return steps
}
