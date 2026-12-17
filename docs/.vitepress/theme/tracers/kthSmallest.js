// Leetcode 378 · 有序矩阵中第 K 小的元素
// 故事：每一行都是排好队的，n 条队伍各派出队首，在堆里比，最小的出列，它后面的人补上。出列第 k 个就是答案。
import { makeRecorder, only } from './_kit.js'
import { Heap } from './_heap.js'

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

export function trace({ matrix = [], k = 1 } = {}) {
  const g = parse(matrix)
  const n = g.length
  if (!n) return only([], '请输入矩阵，行之间用分号隔开，如 1,5,9;10,11,13;12,13,15。')
  if (g.some((r) => r.length !== n)) return only([], '要是 n × n 的方阵（行数和列数一样）。')
  if (n > 3) return only([], '最多 3 × 3。')
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if ((j && g[i][j] < g[i][j - 1]) || (i && g[i][j] < g[i - 1][j])) return only([], '每一行、每一列都要从小到大排好。')
  if (!Number.isInteger(k) || k < 1 || k > n * n) return only([], `k 要在 1 到 ${n * n} 之间。`)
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
    return { rows: g.map((row, i) => ({ label: `行 ${i}`, cells: [...row], marks: mk[i] })), cols: Array.from({ length: n }, (_, j) => j) }
  }
  const before = (x, y) => x.v < y.v || (x.v === y.v && (x.r < y.r || (x.r === y.r && x.c < y.c)))
  const h = Heap({ before, show: (x) => x.v, note: (x) => `行${x.r}列${x.c}`, word: '小', emit: (say, marks) => snap({ ...h.view(marks), table: table(), vars, line, speaker: 'K', say: ctx + say }) })
  h.build(g.map((row, i) => ({ v: row[0], r: i, c: 0 })))
  snap({ ...h.view(), table: table(), vars: [], line: [5, 6, 7], speaker: 'K', say: `${n} 行都是从小到大排好的，像 ${n} 条队伍。先让每条队伍的队首（每行第一个，黄色格）进堆。堆顶就是当前最小的。要找第 ${k} 小：把最小的弹出 ${k - 1} 次，之后的堆顶就是答案。（第一列本来就是从小到大的，已经满足堆的要求。）` })
  for (let t = 1; t <= k - 1; t++) {
    line = [9]
    ctx = `第 ${t} 次弹出：`
    vars = [{ name: 't', value: t }]
    const x = h.pop()
    gone.add(`${x.r},${x.c}`)
    ctx = `第 ${t} 次弹出（${x.v}，排第 ${t} 小）：`
    vars = [{ name: 'val', value: x.v }, { name: 'r', value: x.r }, { name: 'c', value: x.c }]
    if (x.c + 1 < n) {
      line = [10, 11]
      hot = [x.r, x.c + 1]
      h.push({ v: g[x.r][x.c + 1], r: x.r, c: x.c + 1 })
      hot = null
    } else {
      line = [10]
      snap({ ...h.view(), table: table(), vars, line, speaker: 'K', mood: 'calm', say: `${ctx}它已经是第 ${x.r} 行的最后一个了，这条队伍没有人可以补上。` })
    }
  }
  snap({ ...h.view({ 0: 'add' }), table: table(), vars: [], line: [12], speaker: 'K', mood: 'happy', say: `已经弹出了 ${k - 1} 个更小的，现在的堆顶就是第 ${k} 小。答案 = ${h.peek().v}。` })
  return steps
}
