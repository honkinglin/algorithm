// Leetcode 901 · 股票价格跨度
// 故事：今天的价格把栈里不高于它的日子全部吞并，连天数一起带走。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class StockSpanner:
    def __init__(self):
        self.st = []

    def next(self, price: int) -> int:
        span = 1
        while self.st and self.st[-1][0] <= price:
            span += self.st.pop()[1]
        self.st.append((price, span))
        return span
`

export function trace({ prices = [] } = {}) {
  const a = (Array.isArray(prices) ? prices : String(prices).split(',')).map(Number)
  if (!a.length || a.length > 9 || a.some((v) => !Number.isInteger(v) || v < 1)) return only([], T('请输入 1 到 9 个正整数价格。', 'Enter 1 to 9 positive integer prices.'))
  const { steps, snap } = makeRecorder(a)
  const st = []
  const out = []
  const S = (marks, o) => snap({ cells: a, marks, stack: { items: st.map(([p, s]) => `${p}×${s}`), marks: st.length ? { [st.length - 1]: 'probe' } : {}, label: T('价格×天数', 'price×days') }, vars: [{ name: T('已返回', 'returned'), value: out.join(' ') || '-' }], ...o })
  S({}, { line: [2, 3], speaker: 'K', say: T('跨度 = 从今天往前数，连续多少天价格不高于今天。栈里每项记（价格，跨度）。', 'The span is how many consecutive days up to today had a price no higher than today. Each stack entry is (price, span).') })
  a.forEach((price, i) => {
    let span = 1
    while (st.length && st[st.length - 1][0] <= price) {
      const [p, s] = st.pop()
      span += s
      S({ [i]: 'probe' }, { line: [7, 8], speaker: 'K', say: T(`${p} 不高于 ${price}，它代表的 ${s} 天一起并进来，span = ${span}。`, `${p} is not above ${price}: absorb its ${s} day(s), span = ${span}.`) })
    }
    st.push([price, span])
    out.push(span)
    S({ [i]: 'add' }, { line: [9, 10], speaker: 'K', mood: 'happy', say: T(`价格 ${price} 的跨度是 ${span}，入栈。`, `The span for price ${price} is ${span}; push it.`) })
  })
  S({}, { line: 10, speaker: 'K', mood: 'happy', say: T(`所有价格处理完。答案 = [${out.join(',')}]。`, `All prices processed. Answer = [${out.join(',')}].`) })
  return steps
}
