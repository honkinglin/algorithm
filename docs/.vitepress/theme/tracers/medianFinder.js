// Leetcode 295 · 数据流的中位数
// 故事：矮个队和高个队，各派队首站在中间，中位数一眼就能看到。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class MedianFinder:
    def __init__(self):
        self.low = []
        self.high = []

    def addNum(self, num: int) -> None:
        heapq.heappush(self.low, -num)
        heapq.heappush(self.high, -heapq.heappop(self.low))
        if len(self.high) > len(self.low):
            heapq.heappush(self.low, -heapq.heappop(self.high))

    def findMedian(self) -> float:
        if len(self.low) > len(self.high):
            return -self.low[0]
        return (self.high[0] - self.low[0]) / 2
`

const parse = (v) =>
  Array.isArray(v)
    ? v
    : String(v ?? '').split(/[,，]/).map((s) => s.trim()).filter(Boolean).map((s) => { const [m, a] = s.split(/\s+/); return m === 'add' ? ['addNum', a === undefined ? NaN : Number(a)] : m === 'median' ? ['findMedian'] : [m] })

export function trace({ ops = [] } = {}) {
  const list = parse(ops)
  if (!list.length || list.length > 10) return only([], T('请输入 1 到 10 个操作，例如 add 1,add 2,median。', 'Enter 1 to 10 operations, for example add 1,add 2,median.'))
  if (list.some(([m, a]) => !['addNum', 'findMedian'].includes(m) || (m === 'addNum' && !Number.isFinite(a)))) return only([], T('操作只能是 add 数字、median。', 'Operations are add <number> and median.'))
  const { steps, snap } = makeRecorder([])
  const low = [] // 从大到小，第一个是堆顶
  const high = [] // 从小到大，第一个是堆顶
  const out = []
  const table = (lm, hm) => ({
    cols: false,
    rows: [
      { label: 'low', cells: low.length ? [...low] : ['-'], marks: lm && low.length ? { 0: lm } : {} },
      { label: 'high', cells: high.length ? [...high] : ['-'], marks: hm && high.length ? { 0: hm } : {} },
    ],
  })
  const S = (o) => snap({ cells: [], vars: [], ...o })
  S({ table: table(), line: [2, 3, 4], speaker: 'K', say: T('low 放较小的一半（大顶堆），high 放较大的一半（小顶堆）。每行最左边是堆顶，其余按大小排开方便看。', 'low keeps the smaller half (max-heap), high the larger half (min-heap). The leftmost cell of each row is the top; the rest are shown in order for readability.') })
  for (const [m, a] of list) {
    if (m === 'addNum') {
      low.push(a)
      low.sort((x, y) => y - x)
      S({ table: table('probe'), line: [7], speaker: 'K', say: T(`加入 ${a}：先进 low。`, `Add ${a}: it goes into low first.`) })
      const up = low.shift()
      high.push(up)
      high.sort((x, y) => x - y)
      S({ table: table(null, 'probe'), line: [8], speaker: 'K', say: T(`把 low 里最大的 ${up} 交给 high，保证左边都不大于右边。`, `Hand the largest of low, ${up}, to high, so the left side never exceeds the right.`) })
      if (high.length > low.length) {
        const down = high.shift()
        low.unshift(down)
        S({ table: table('add'), line: [9, 10], speaker: 'K', say: T(`high 人多了，把它最小的 ${down} 还给 low。`, `high is now larger, so return its smallest, ${down}, to low.`) })
      }
      out.push(null)
    } else {
      if (!low.length) return only([], T('还没有数，不能求中位数。', 'There are no numbers yet.'))
      const odd = low.length > high.length
      const v = odd ? low[0] : (low[0] + high[0]) / 2
      out.push(v)
      S({ table: table('warn', odd ? null : 'warn'), line: odd ? [13, 14] : [15], speaker: 'K', mood: 'happy', say: odd ? T(`总数是奇数，low 多一个，它的堆顶 ${v} 就是中位数。`, `The count is odd and low has one more, so its top ${v} is the median.`) : T(`总数是偶数，两个堆顶 ${low[0]} 和 ${high[0]} 取平均，得 ${v}。`, `The count is even: average the two tops ${low[0]} and ${high[0]} to get ${v}.`) })
    }
  }
  S({ table: table(), line: 15, speaker: 'K', mood: 'happy', say: T(`操作做完了。没有返回值的操作用空值占位。答案 = ${JSON.stringify(out)}。`, `All operations done. Operations without a return value are shown as null. Answer = ${JSON.stringify(out)}.`) })
  return steps
}
