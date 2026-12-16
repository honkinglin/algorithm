// Leetcode 236 · 二叉树的最近公共祖先
// 故事：派两个侦察兵下去找 p 和 q。找到的人把自己的名字往上报，一个节点要是左右两边都收到了报告，它就是最近公共祖先。
import { makeRecorder, only } from './_kit.js'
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

export function trace({ root = '', p = 0, q = 0 } = {}) {
  const tr = parse(root)
  if (tr.error) return only([], tr.error)
  const find = (v) => tr.nodes.findIndex((n) => n.v === v)
  const pi = find(p)
  const qi = find(q)
  if (tr.root === null || pi < 0 || qi < 0) return only([], 'p 和 q 都必须是树里存在的节点值。')
  const { steps, snap } = makeRecorder([])
  const stack = []
  const ret = {}
  const labels = [{ name: 'p', id: pi }, { name: 'q', id: qi }]
  const vars = [{ name: 'p', value: String(p) }, { name: 'q', value: String(q) }]
  const S = (cur, o) => {
    const marks = {}
    const notes = {}
    Object.keys(ret).forEach((id) => {
      notes[id] = ret[id] === null ? '↑空' : `↑${tr.nodes[ret[id]].v}`
      if (ret[id] !== null) marks[id] = 'add'
    })
    stack.forEach((id) => { marks[id] = 'warn' })
    if (cur !== null) marks[cur] = o.hit ? 'add' : 'probe'
    const { hit, ...rest } = o
    return snap({ cells: [], ...view(tr, { marks, labels, notes }), stack: callStack(stack.map((id) => `lca(${tr.nodes[id].v})`)), vars, ...rest })
  }
  const nm = (id) => (id === null ? '空' : String(tr.nodes[id].v))
  S(null, { line: [3], speaker: 'K', say: `要找 p = ${p} 和 q = ${q} 的最近公共祖先。每个节点只做一件事：看看自己是不是 p 或 q，不是就派人去左右两边找，再根据两边带回来的消息决定怎么往上报。` })
  const dfs = (id) => {
    const n = tr.nodes[id]
    stack.push(id)
    if (id === pi || id === qi) {
      ret[id] = id
      S(id, { hit: true, line: [3, 4], speaker: 'K', mood: 'happy', say: `来到 ${n.v}：它就是 ${id === pi ? 'p' : 'q'}！不用再往下找了，直接把自己报上去（返回 ${n.v}）。` })
      stack.pop()
      return id
    }
    S(id, { line: [3, 5, 6], speaker: 'K', say: `来到 ${n.v}：不是 p 也不是 q。先派人去左边找，再派人去右边找。` })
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
      say = `回到 ${n.v}：左边带回 ${nm(left)}，右边带回 ${nm(right)}，两边都找到了人！p 和 q 被 ${n.v} 分在两边，它就是最近公共祖先，把自己报上去。`
    } else if (left !== null) {
      res = left
      line = [7, 9, 10]
      say = `回到 ${n.v}：左边带回 ${nm(left)}，右边什么也没找到（空）。把左边的消息原样往上报：${nm(left)}。`
    } else if (right !== null) {
      res = right
      line = [7, 9, 11]
      say = `回到 ${n.v}：左边什么也没找到（空），右边带回 ${nm(right)}。把右边的消息原样往上报：${nm(right)}。`
    } else {
      res = null
      line = [7, 9, 11]
      say = `回到 ${n.v}：左右两边都没有找到 p 或 q，往上报「空」。`
    }
    ret[id] = res
    stack.pop()
    S(id, { line, speaker: 'K', mood, say })
    return res
  }
  const ans = dfs(tr.root)
  stack.length = 0
  S(null, { line: [11], speaker: 'K', mood: 'happy', say: `根节点收到了最终消息。答案 = ${tr.nodes[ans].v}。` })
  return steps
}
