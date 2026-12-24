// Leetcode 895 · 最大频率栈
// 故事：按「第几次来」分层：第 1 次来的站第 1 层，第 2 次来的站第 2 层；出人永远从最高层的最后一位开始。
import { makeRecorder, only } from './_kit.js'
import { parseOps } from './_ops.js'
import { T } from './_lang.js'

export const code = `class FreqStack:
    def __init__(self):
        self.freq = {}
        self.group = {}
        self.top = 0
    def push(self, val):
        f = self.freq.get(val, 0) + 1
        self.freq[val] = f
        self.group.setdefault(f, []).append(val)
        self.top = max(self.top, f)
    def pop(self):
        val = self.group[self.top].pop()
        self.freq[val] -= 1
        if not self.group[self.top]:
            self.top -= 1
        return val
`

export function trace({ ops = [] } = {}) {
  const list = parseOps(ops, { p: 'push', o: 'pop' })
  let size = 0
  const bad = list.some(([f, ...a]) => { if (f === 'push') { size++; return a.length !== 1 } size--; return f !== 'pop' || size < 0 })
  if (!list.length || list.length > 12 || bad) return only([], T('操作写成 p5;p7;o（压入、弹出），最多 12 个，空栈时不能弹。', 'Write operations like p5;p7;o (push, pop), at most 12, and never pop an empty stack.'))
  const { steps, snap } = makeRecorder([])
  const freq = {}
  const group = {}
  let top = 0
  const got = []
  const S = (hot, o) => {
    const levels = Math.max(1, ...Object.keys(group).map(Number))
    const width = Math.max(1, ...Object.values(group).map((g) => g.length))
    const cols = Array.from({ length: width }, (_, k) => k)
    snap({
      cells: [],
      table: { cols, rows: Array.from({ length: levels }, (_, k) => k + 1).reverse().map((f) => ({ label: T(`第${f}次`, `#${f}`), cells: cols.map((x) => (group[f]?.[x] === undefined ? '-' : String(group[f][x]))), marks: hot && hot[0] === f ? { [hot[1]]: 'probe' } : {} })) },
      vars: [{ name: 'top', value: top }, { name: 'freq', value: Object.entries(freq).filter((e) => e[1]).map(([k, v]) => `${k}×${v}`).join(' ') || '-' }],
      ...o,
    })
  }
  S(null, { line: [3, 4, 5], speaker: 'K', say: T('每一行是一层：某个数第 f 次被压入，就放进第 f 层。top 是目前最高的层。', 'Each row is a level: the f-th copy of a value goes onto level f. top is the highest level in use.') })
  for (const [f, v] of list) {
    if (f === 'push') {
      got.push(null)
      freq[v] = (freq[v] || 0) + 1
      const l = freq[v]
      ;(group[l] ??= []).push(v)
      top = Math.max(top, l)
      S([l, group[l].length - 1], { line: [7, 8, 9, 10], speaker: 'K', say: T(`push(${v})：${v} 现在有 ${l} 份，新的这份放到第 ${l} 层。`, `push(${v}): there are now ${l} cop${l === 1 ? 'y' : 'ies'} of ${v}, so this one goes to level ${l}.`) })
    } else {
      const x = group[top].pop()
      freq[x]--
      got.push(x)
      const was = top
      if (!group[top].length) top--
      S(null, { line: [12, 13, 14, 15, 16], speaker: 'K', mood: 'happy', say: T(`pop()：从第 ${was} 层末尾拿走 ${x}，它是出现最多、并且最晚进来的。`, `pop(): take ${x} from the end of level ${was}; it is among the most frequent and the latest of them.`) })
    }
  }
  const out = JSON.stringify(got)
  S(null, { line: 16, speaker: 'K', mood: 'happy', say: T(`操作做完了，按顺序列出返回值（没有返回值的操作留空位）。答案 = ${out}。`, `All operations are done; here are the return values in order (a blank when there is none). Answer = ${out}.`) })
  return steps
}
