// Leetcode 1019 · 链表中的下一个更大节点
// 故事：链表只能往后走，先抄成数组，再用单调栈：栈里是「还在等一个更大的人」的节点。
import { makeRecorder, only } from './_kit.js'
import { chain, ptr, view } from './_list.js'

export const code = `class Solution:
    def nextLargerNodes(self, head: Optional[ListNode]) -> List[int]:
        values = []
        curr = head
        while curr:
            values.append(curr.val)
            curr = curr.next
        res = [0] * len(values)
        stack = []
        for i, val in enumerate(values):
            while stack and values[stack[-1]] < val:
                idx = stack.pop()
                res[idx] = val
            stack.append(i)
        return res
`

export function trace({ head = [] } = {}) {
  if (!head.length) return only([], '请输入至少一个节点。')
  if (head.length > 8) return only([], '最多 8 个节点。')
  const nodes = head.map(String)
  const n = nodes.length
  const nx = chain(n)
  const { steps, snap } = makeRecorder([])
  const res = new Array(n).fill(0)
  const stack = []
  const S = (cur, extra, o) => {
    const m = {}
    stack.forEach((i) => { m[i] = 'warn' })
    if (cur !== null) m[cur] = m[cur] ?? 'probe'
    return snap({ cells: res.map(String), marks: extra, ...view(nodes, nx, { marks: m, pointers: cur === null ? [] : [ptr('curr', cur)] }), stack: { items: stack.map((i) => nodes[i]), label: '等更大的', marks: stack.length ? { [stack.length - 1]: 'probe' } : {} }, ...o })
  }
  S(null, {}, { vars: [], line: [3, 4, 5, 6, 7, 8, 9], speaker: 'K', say: '链表不能按下标访问，先把值抄到数组里。下面的格子是答案 res（先都填 0），右边的栈里放「还在等一个更大的人」的节点，黄色就是它们。' })
  for (let i = 0; i < n; i++) {
    while (stack.length && head[stack[stack.length - 1]] < head[i]) {
      const idx = stack.pop()
      res[idx] = head[i]
      S(i, { [idx]: 'add' }, { vars: [], line: [10, 11, 12], speaker: 'K', mood: 'happy', say: `${head[i]} 比栈顶的 ${head[idx]} 大：${head[idx]} 等到了！它的下一个更大节点就是 ${head[i]}，res 里填 ${head[i]}，${head[idx]} 出栈。` })
    }
    stack.push(i)
    S(i, {}, { vars: [], line: 13, speaker: 'K', say: `栈里没有比 ${head[i]} 小的了（或栈空了）。${head[i]} 自己也要等一个更大的，入栈。` })
  }
  S(null, {}, { vars: [], line: 14, speaker: 'K', mood: 'happy', say: `链表走完了。还留在栈里的节点后面再也没有更大的，res 里保持 0。答案 = [${res.join(',')}]。` })
  return steps
}
