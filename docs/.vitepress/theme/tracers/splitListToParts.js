// Leetcode 725 · 分隔链表
// 故事：分组春游：人数除以组数，余下几个人，就让前几组各多一个。
import { makeRecorder, only } from './_kit.js'
import { chain, ptr, view, checkVals, walk } from './_list.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def splitListToParts(self, head: Optional[ListNode], k: int) -> List[Optional[ListNode]]:
        n, cur = 0, head
        while cur:
            n, cur = n + 1, cur.next
        size, extra = divmod(n, k)
        parts, cur = [], head
        for i in range(k):
            parts.append(cur)
            width = size + (1 if i < extra else 0)
            for _ in range(width - 1):
                cur = cur.next
            if cur:
                cur.next, cur = None, cur.next
        return parts
`

export function trace({ head = [], k = 1 } = {}) {
  const bad = checkVals(head, 10)
  if (bad) return only([], bad)
  if (k < 1 || k > 6) return only([], T('k 要在 1 到 6 之间。', 'k must be between 1 and 6.'))
  const nodes = head.map(String)
  const n = nodes.length
  const nx = chain(n)
  const { steps, snap } = makeRecorder([])
  const size = Math.floor(n / k)
  const extra = n % k
  const parts = []
  const owner = {}
  const S = (cur, o) => snap({ cells: [], ...view(nodes, nx, { marks: owner, pointers: [ptr('cur', cur)] }), vars: [{ name: 'size', value: size }, { name: 'extra', value: extra }, { name: 'parts', value: JSON.stringify(parts) }], ...o })
  let cur = n ? 0 : null
  S(cur, { line: [3, 4, 5, 6], speaker: 'K', say: T(`数一数一共 ${n} 个，分 ${k} 组：每组 ${size} 个，还剩 ${extra} 个，给前 ${extra} 组各多分一个。`, `There are ${n} nodes for ${k} parts: ${size} each with ${extra} left over, so the first ${extra} get one more.`) })
  for (let i = 0; i < k; i++) {
    const width = size + (i < extra ? 1 : 0)
    const from = cur
    const got = []
    for (let j = 0; j < width; j++) {
      got.push(Number(nodes[cur]))
      owner[cur] = i % 2 ? 'warn' : 'add'
      if (j < width - 1) cur = nx[cur]
    }
    parts.push(got)
    if (width === 0) {
      S(cur, { line: [8, 9, 10], speaker: 'K', say: T(`第 ${i + 1} 组分不到人了，是空链表。`, `Part ${i + 1} gets nobody: an empty list.`) })
      continue
    }
    const tail = cur
    const next = nx[tail]
    nx[tail] = null
    cur = next
    S(cur, { line: [9, 10, 11, 12, 13, 14], speaker: 'K', say: T(`第 ${i + 1} 组要 ${width} 个：从 ${nodes[from]} 数到 ${nodes[tail]}，在这里剪断。`, `Part ${i + 1} takes ${width}: from ${nodes[from]} to ${nodes[tail]}, then cut here.`) })
  }
  const out = JSON.stringify(parts)
  S(null, { line: 15, speaker: 'K', mood: 'happy', say: T(`${k} 组都分好了。答案 = ${out}。`, `All ${k} parts are ready. Answer = ${out}.`) })
  return steps
}
