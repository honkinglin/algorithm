// Leetcode 92 · 反转链表 II
// 故事：只让队伍中间一段人转身，转完再把两头接回去。
import { makeRecorder, only } from './_kit.js'
import { chain, ptr, view, checkVals, walk, at, nm } from './_list.js'

export const code = `class Solution:
    def reverseBetween(self, head: Optional[ListNode], left: int, right: int) -> Optional[ListNode]:
        dummy = ListNode(0, head)
        p0 = dummy
        for _ in range(left - 1):
            p0 = p0.next
        prev, curr = None, p0.next
        for _ in range(right - left + 1):
            nxt = curr.next
            curr.next = prev
            prev = curr
            curr = nxt
        p0.next.next = curr
        p0.next = prev
        return dummy.next
`

export function trace({ head = [], left = 1, right = 1 } = {}) {
  if (!head.length) return only([], '请输入至少一个节点。')
  const bad = checkVals(head)
  if (bad) return only([], bad)
  if (!(left >= 1 && left <= right && right <= head.length)) return only([], '要满足 1 ≤ left ≤ right ≤ 节点个数。')
  const nodes = ['D', ...head.map(String)]
  const n = nodes.length
  const nx = chain(n)
  const { steps, snap } = makeRecorder([])
  const S = (o) => snap({ cells: [], ...o })
  const rev = new Set()
  const marks = (extra = {}) => { const m = { 0: 'ext' }; rev.forEach((i) => { m[i] = 'add' }); return { ...m, ...extra } }
  const V = (p0, prev, curr) => [{ name: 'p0', value: nodes[p0] }, ...(prev === undefined ? [] : [{ name: 'prev', value: nm(nodes, prev) }, { name: 'curr', value: nm(nodes, curr) }])]
  let p0 = 0
  S({ ...view(nodes, nx, { marks: marks(), pointers: [ptr('p0', 0)] }), vars: V(0), line: [3, 4], speaker: 'K', say: `只反转第 ${left} 到第 ${right} 个人。先放哨兵 D（这样从第 1 个开始反转也行），p0 站在 D。p0 要走到「反转段的前一个人」。` })
  for (let i = 0; i < left - 1; i++) {
    p0 = nx[p0]
    S({ ...view(nodes, nx, { marks: marks(), pointers: [ptr('p0', p0)] }), vars: V(p0), line: [5, 6], speaker: 'K', say: `p0 前进一步，到了 ${nodes[p0]}。` })
  }
  let prev = null
  let curr = nx[p0]
  S({ ...view(nodes, nx, { marks: marks({ [curr]: 'probe' }), pointers: [ptr('p0', p0), ptr('curr', curr)] }), vars: V(p0, null, curr), line: 7, speaker: 'K', say: `p0 在 ${nodes[p0]} 就位，它后面的 ${nodes[curr]} 是反转段的第一个。从这里开始，用反转链表（206）的办法反转 ${right - left + 1} 个人。` })
  for (let k = 0; k < right - left + 1; k++) {
    const nxt = nx[curr]
    nx[curr] = prev
    rev.add(curr)
    S({ ...view(nodes, nx, { marks: marks({ [curr]: 'probe' }), pointers: [ptr('p0', p0), ptr('prev', prev), ptr('curr', curr), ptr('nxt', nxt === null ? n : nxt)], hot: [curr] }), vars: V(p0, prev, curr), line: [8, 9, 10], speaker: 'K', mood: 'surprised', say: `先记住 nxt = ${nm(nodes, nxt)}，再让 ${nodes[curr]} 转身：它的 next 改成 ${nm(nodes, prev)}。` })
    prev = curr
    curr = nxt
    S({ ...view(nodes, nx, { marks: marks(), pointers: [ptr('p0', p0), ptr('prev', prev), ptr('curr', at(curr, n))] }), vars: V(p0, prev, curr), line: [11, 12], speaker: 'K', say: `prev、curr 一起前进：prev = ${nodes[prev]}，curr = ${nm(nodes, curr)}。` })
  }
  const first = nx[p0]
  nx[first] = curr
  S({ ...view(nodes, nx, { marks: marks(), pointers: [ptr('p0', p0), ptr('prev', prev), ptr('curr', at(curr, n))], hot: [first] }), vars: V(p0, prev, curr), line: 13, speaker: 'K', mood: 'surprised', say: `反转完了。原来反转段的第一个人 ${nodes[first]}，现在是这段的最后一个，让它接上后面还没动的队伍：p0.next.next = curr（${nm(nodes, curr)}）。` })
  nx[p0] = prev
  S({ ...view(nodes, nx, { marks: marks(), pointers: [ptr('p0', p0), ptr('prev', prev), ptr('curr', at(curr, n))], hot: [p0] }), vars: V(p0, prev, curr), line: 14, speaker: 'K', say: `再让 p0 接上反转段的新队头：p0.next = prev（${nodes[prev]}）。两头都接好了。` })
  S({ ...view(nodes, nx, { marks: marks(), pointers: [] }), vars: V(p0, prev, curr), line: 15, speaker: 'K', mood: 'happy', say: `返回 dummy.next。答案 = [${walk(nodes, nx, 0).slice(1).join(',')}]。` })
  return steps
}
