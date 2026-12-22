// (English narration)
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
  if (!head.length) return only([], 'Please enter at least one node.')
  if (head.length > 8) return only([], 'At most 8 nodes.')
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
    return snap({ cells: res.map(String), marks: extra, ...view(nodes, nx, { marks: m, pointers: cur === null ? [] : [ptr('curr', cur)] }), stack: { items: stack.map((i) => nodes[i]), label: 'awaiting a bigger one', marks: stack.length ? { [stack.length - 1]: 'probe' } : {} }, ...o })
  }
  S(null, {}, { vars: [], line: [3, 4, 5, 6, 7, 8, 9], speaker: 'K', say: 'A linked list cannot be indexed, so copy the values into an array first. The cells below are the answer res (all 0 at first); the stack on the right holds the nodes “still waiting for someone bigger”, shown in yellow.' })
  for (let i = 0; i < n; i++) {
    while (stack.length && head[stack[stack.length - 1]] < head[i]) {
      const idx = stack.pop()
      res[idx] = head[i]
      S(i, { [idx]: 'add' }, { vars: [], line: [10, 11, 12], speaker: 'K', mood: 'happy', say: `${head[i]} is bigger than the stack top ${head[idx]}: ${head[idx]} got what it waited for! Its next greater node is ${head[i]}; write ${head[i]} into res and pop ${head[idx]}.` })
    }
    stack.push(i)
    S(i, {}, { vars: [], line: 13, speaker: 'K', say: `Nothing smaller than ${head[i]} is left in the stack (or it is empty). ${head[i]} must itself wait for a bigger one, so push it.` })
  }
  S(null, {}, { vars: [], line: 14, speaker: 'K', mood: 'happy', say: `The list is finished. Nodes still in the stack have nothing bigger after them, so res stays 0. Answer = [${res.join(',')}].` })
  return steps
}
