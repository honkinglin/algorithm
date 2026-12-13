// Leetcode 1290 · 二进制链表转整数
// 故事：从高位到低位读二进制。每读一位，先把已有的数乘 2（左移一位），再加上这一位。
import { makeRecorder, only } from './_kit.js'
import { chain, ptr, view } from './_list.js'

export const code = `class Solution:
    def getDecimalValue(self, head: Optional[ListNode]) -> int:
        result = 0
        curr = head
        while curr:
            result = (result << 1) | curr.val
            curr = curr.next
        return result
`

export function trace({ head = [] } = {}) {
  if (!head.length) return only([], '请输入至少一个 0 或 1。')
  if (head.length > 15) return only([], "最多 15 个节点。")
  if (head.some((v) => v !== 0 && v !== 1)) return only([], '节点只能是 0 或 1。')
  const nodes = head.map(String)
  const n = nodes.length
  const nx = chain(n)
  const { steps, snap } = makeRecorder([])
  const S = (o) => snap({ cells: [], ...o })
  let result = 0
  const V = () => [{ name: 'result', value: result }, { name: 'result(二进制)', value: result.toString(2) }]
  const done = (c) => { const m = {}; for (let i = 0; i < c; i++) m[i] = 'add'; return m }
  S({ ...view(nodes, nx, { pointers: [ptr('curr', 0)] }), vars: V(), line: [3, 4], speaker: 'K', say: '链表从头到尾是二进制的高位到低位。result 从 0 开始，每读一位，就让已经读到的数「左移一位」（乘 2），再把这一位接在最后面。' })
  for (let i = 0; i < n; i++) {
    const before = result
    result = (result << 1) | head[i]
    const m = done(i)
    m[i] = 'probe'
    S({ ...view(nodes, nx, { marks: m, pointers: [ptr('curr', i)] }), vars: V(), line: [5, 6, 7], speaker: 'K', mood: head[i] ? 'happy' : 'calm', say: `读到 ${head[i]}：${before} 左移一位是 ${before * 2}，再把这一位 ${head[i]} 接上去，result = ${result}（二进制 ${result.toString(2)}）。` })
  }
  S({ ...view(nodes, nx, { marks: done(n) }), vars: V(), line: 8, speaker: 'K', mood: 'happy', say: `curr 走到 None，整个二进制数 ${head.join('')} 读完了。答案 = ${result}。` })
  return steps
}
