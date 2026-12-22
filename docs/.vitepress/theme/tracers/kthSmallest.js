// Leetcode 378 · 有序矩阵中第 K 小的元素
// 故事：每一行都是排好队的，n 条队伍各派出队首，在堆里比，最小的出列，它后面的人补上。出列第 k 个就是答案。
import { makeRecorder, only } from './_kit.js'
import { Heap } from './_heap.js'
import { T } from './_lang.js'

export const code = `import heapq
class Solution:
    def kthSmallest(self, matrix: List[List[int]], k: int) -> int:
        n = len(matrix)
        heap = []
        for i in range(n):
            heapq.heappush(heap, (matrix[i][0], i, 0))
        for _ in range(k - 1):
            val, r, c = heapq.heappop(heap)
            if c + 1 < n:
                heapq.heappush(heap, (matrix[r][c + 1], r, c + 1))
        return heap[0][0]
`

function parse(matrix) {
  if (Array.isArray(matrix)) return matrix.map((r) => [...r])
  return String(matrix).split(/[;；|/]/).map((r) => (r.match(/-?\d+/g) || []).map(Number)).filter((r) => r.length)
}

const ord = (k) => (k % 100 >= 11 && k % 100 <= 13 ? 'th' : ['th', 'st', 'nd', 'rd'][k % 10] || 'th')

export function trace({ matrix = [], k = 1 } = {}) {
  const g = parse(matrix)
  const n = g.length
  if (!n) return only([], T('请输入矩阵，行之间用分号隔开，如 1,5,9;10,11,13;12,13,15。', 'Please enter a matrix with rows separated by semicolons, e.g. 1,5,9;10,11,13;12,13,15.'))
  if (g.some((r) => r.length !== n)) return only([], T('要是 n × n 的方阵（行数和列数一样）。', 'It must be an n × n square matrix (same number of rows and columns).'))
  if (n > 3) return only([], T('最多 3 × 3。', 'At most 3 × 3.'))
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if ((j && g[i][j] < g[i][j - 1]) || (i && g[i][j] < g[i - 1][j])) return only([], T('每一行、每一列都要从小到大排好。', 'Every row and column must be sorted in ascending order.'))
  if (!Number.isInteger(k) || k < 1 || k > n * n) return only([], T(`k 要在 1 到 ${n * n} 之间。`, `k must be between 1 and ${n * n}.`))
  const { steps, snap } = makeRecorder([])
  const gone = new Set()
  let line = [5, 6, 7]
  let ctx = ''
  let vars = []
  let hot = null
  const table = () => {
    const mk = {}
    for (let i = 0; i < n; i++) mk[i] = {}
    gone.forEach((key) => { const [r, c] = key.split(',').map(Number); mk[r][c] = 'drop' })
    h.a.forEach((x) => { mk[x.r][x.c] = 'warn' })
    if (hot) mk[hot[0]][hot[1]] = 'probe'
    return { rows: g.map((row, i) => ({ label: T(`行 ${i}`, `Row ${i}`), cells: [...row], marks: mk[i] })), cols: Array.from({ length: n }, (_, j) => j) }
  }
  const before = (x, y) => x.v < y.v || (x.v === y.v && (x.r < y.r || (x.r === y.r && x.c < y.c)))
  const h = Heap({ before, show: (x) => x.v, note: (x) => T(`行${x.r}列${x.c}`, `r${x.r}c${x.c}`), word: '小', emit: (say, marks) => snap({ ...h.view(marks), table: table(), vars, line, speaker: 'K', say: ctx + say }) })
  h.build(g.map((row, i) => ({ v: row[0], r: i, c: 0 })))
  snap({ ...h.view(), table: table(), vars: [], line: [5, 6, 7], speaker: 'K', say: T(`${n} 行都是从小到大排好的，像 ${n} 条队伍。先让每条队伍的队首（每行第一个，黄色格）进堆。堆顶就是当前最小的。要找第 ${k} 小：把最小的弹出 ${k - 1} 次，之后的堆顶就是答案。（第一列本来就是从小到大的，已经满足堆的要求。）`, `All ${n} rows are sorted ascending, like ${n} queues. First put the front of each queue (the first number of each row, yellow cells) into the heap. The top is the current smallest. To find the ${k}${ord(k)} smallest: pop the smallest ${k - 1} time${k - 1 === 1 ? '' : 's'}, and the top afterwards is the answer. (The first column is already ascending, so it already satisfies the heap requirement.)`) })
  for (let t = 1; t <= k - 1; t++) {
    line = [9]
    ctx = T(`第 ${t} 次弹出：`, `Pop ${t}: `)
    vars = [{ name: 't', value: t }]
    const x = h.pop()
    gone.add(`${x.r},${x.c}`)
    ctx = T(`第 ${t} 次弹出（${x.v}，排第 ${t} 小）：`, `Pop ${t} (${x.v}, the ${t}${ord(t)} smallest): `)
    vars = [{ name: 'val', value: x.v }, { name: 'r', value: x.r }, { name: 'c', value: x.c }]
    if (x.c + 1 < n) {
      line = [10, 11]
      hot = [x.r, x.c + 1]
      h.push({ v: g[x.r][x.c + 1], r: x.r, c: x.c + 1 })
      hot = null
    } else {
      line = [10]
      snap({ ...h.view(), table: table(), vars, line, speaker: 'K', mood: 'calm', say: T(`${ctx}它已经是第 ${x.r} 行的最后一个了，这条队伍没有人可以补上。`, `${ctx}It was the last number of row ${x.r}, so nobody can step up in that queue.`) })
    }
  }
  snap({ ...h.view({ 0: 'add' }), table: table(), vars: [], line: [12], speaker: 'K', mood: 'happy', say: T(`已经弹出了 ${k - 1} 个更小的，现在的堆顶就是第 ${k} 小。答案 = ${h.peek().v}。`, `${k - 1} smaller number${k - 1 === 1 ? ' has' : 's have'} been popped, so the top now is the ${k}${ord(k)} smallest. Answer = ${h.peek().v}.`) })
  return steps
}
