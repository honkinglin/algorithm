// (English narration)
import { makeRecorder, only } from './_kit.js'
import { withLang } from './_lang.js'
import { parse, view, callStack } from './_tree.js'

export const code = `class Solution:
    def lowestCommonAncestor(self, root: 'TreeNode', p: 'TreeNode', q: 'TreeNode') -> 'TreeNode':
        if root is None or root == p or root == q:
            return root
        left = self.lowestCommonAncestor(root.left, p, q)
        right = self.lowestCommonAncestor(root.right, p, q)
        if left and right:
            return root
        if left:
            return left
        return right
`

function run({ root = '', p = 0, q = 0 } = {}) {
  const tr = parse(root)
  if (tr.error) return only([], tr.error)
  const find = (v) => tr.nodes.findIndex((n) => n.v === v)
  const pi = find(p)
  const qi = find(q)
  if (tr.root === null || pi < 0 || qi < 0) return only([], 'p and q must both be values of nodes in the tree.')
  const { steps, snap } = makeRecorder([])
  const stack = []
  const ret = {}
  const labels = [{ name: 'p', id: pi }, { name: 'q', id: qi }]
  const vars = [{ name: 'p', value: String(p) }, { name: 'q', value: String(q) }]
  const S = (cur, o) => {
    const marks = {}
    const notes = {}
    Object.keys(ret).forEach((id) => {
      notes[id] = ret[id] === null ? '↑empty' : `↑${tr.nodes[ret[id]].v}`
      if (ret[id] !== null) marks[id] = 'add'
    })
    stack.forEach((id) => { marks[id] = 'warn' })
    if (cur !== null) marks[cur] = o.hit ? 'add' : 'probe'
    const { hit, ...rest } = o
    return snap({ cells: [], ...view(tr, { marks, labels, notes }), stack: callStack(stack.map((id) => `lca(${tr.nodes[id].v})`)), vars, ...rest })
  }
  const nm = (id) => (id === null ? 'empty' : String(tr.nodes[id].v))
  S(null, { line: [3], speaker: 'K', say: `Find the lowest common ancestor of p = ${p} and q = ${q}. Each node does one thing: check whether it is p or q; if not, send searches left and right and decide what to report from what comes back.` })
  const dfs = (id) => {
    const n = tr.nodes[id]
    stack.push(id)
    if (id === pi || id === qi) {
      ret[id] = id
      S(id, { hit: true, line: [3, 4], speaker: 'K', mood: 'happy', say: `Arrive at ${n.v}: it is ${id === pi ? 'p' : 'q'}! No need to search further down, report itself (return ${n.v}).` })
      stack.pop()
      return id
    }
    S(id, { line: [3, 5, 6], speaker: 'K', say: `Arrive at ${n.v}: neither p nor q. Send one search left, then one right.` })
    const left = n.l === null ? null : dfs(n.l)
    const right = n.r === null ? null : dfs(n.r)
    let res
    let line
    let say
    let mood = 'calm'
    if (left !== null && right !== null) {
      res = id
      line = [7, 8]
      mood = 'happy'
      say = `Back at ${n.v}: the left brings ${nm(left)} and the right ${nm(right)}, found on both sides! ${n.v} separates p and q, so it is the lowest common ancestor; report itself.`
    } else if (left !== null) {
      res = left
      line = [7, 9, 10]
      say = `Back at ${n.v}: the left brings ${nm(left)}, the right found nothing (empty). Pass the left report up unchanged: ${nm(left)}.`
    } else if (right !== null) {
      res = right
      line = [7, 9, 11]
      say = `Back at ${n.v}: the left found nothing (empty), the right brings ${nm(right)}. Pass the right report up unchanged: ${nm(right)}.`
    } else {
      res = null
      line = [7, 9, 11]
      say = `Back at ${n.v}: neither side found p or q, report empty.`
    }
    ret[id] = res
    stack.pop()
    S(id, { line, speaker: 'K', mood, say })
    return res
  }
  const ans = dfs(tr.root)
  stack.length = 0
  S(null, { line: [11], speaker: 'K', mood: 'happy', say: `The root received the final report. Answer = ${tr.nodes[ans].v}.` })
  return steps
}

export const trace = withLang('en', run)
