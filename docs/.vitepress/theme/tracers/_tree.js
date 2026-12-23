// 二叉树题共用：解析力扣的层序输入、生成 TreeStage 需要的画面数据（见 components/TreeStage.vue）
// 树的结构：{ nodes: [{ v, l, r }], root }，l / r 是 nodes 里的下标或 null
import { T as L } from './_lang.js'

export const MAX_NODES = 15

// 输入可以是 "3,9,20,null,null,15,7"（播放器输入框）或数组（校验器），null 表示没有这个孩子
export function parse(input) {
  let vals
  if (Array.isArray(input)) vals = input
  else {
    const s = String(input ?? '').trim()
    vals = s === '' ? [] : s.split(',').map((t) => t.trim())
  }
  vals = vals.map((t) => (t === null || t === 'null' || t === '#' || t === '' ? null : Number(t)))
  if (vals.some((v) => v !== null && Number.isNaN(v))) return { error: L('节点值要写数字，没有的节点写 null，用逗号隔开。', 'Node values must be numbers, write null for a missing node, separated by commas.') }
  if (!vals.length || vals[0] === null) return { nodes: [], root: null }
  if (vals.filter((v) => v !== null).length > MAX_NODES) return { error: L(`最多 ${MAX_NODES} 个节点。`, `At most ${MAX_NODES} nodes.`) }
  const nodes = [{ v: vals[0], l: null, r: null }]
  const q = [0]
  let i = 1
  while (q.length && i < vals.length) {
    const id = q.shift()
    for (const side of ['l', 'r']) {
      if (i >= vals.length) break
      const v = vals[i++]
      if (v !== null) {
        nodes.push({ v, l: null, r: null })
        nodes[id][side] = nodes.length - 1
        q.push(nodes.length - 1)
      }
    }
  }
  return { nodes, root: 0 }
}

export const clone = (t) => ({ nodes: t.nodes.map((n) => ({ ...n })), root: t.root })

// 一棵树的画面。opts: { label, marks, labels: [{name, id}], notes, hot }
export const T = (t, opts = {}) => ({ nodes: t.nodes.map((n) => ({ ...n })), root: t.root, ...opts })
// 单棵树的步骤画面：{ trees: [T(...)] }
export const view = (t, opts = {}) => ({ trees: [T(t, opts)] })

// 递归栈：items 是调用名，比如 ['dfs(3)', 'dfs(9)']
export const callStack = (items, label = L('递归栈', 'call stack')) => ({ items: [...items], marks: items.length ? { [items.length - 1]: 'probe' } : {}, label })

// 按层序写成力扣的格式，例如 [4,7,2,9,6,3,1]，缺的孩子写 null，末尾的 null 去掉
export function toLevel(t) {
  if (t.root === null) return []
  const out = []
  const q = [t.root]
  while (q.length) {
    const id = q.shift()
    if (id === null) { out.push(null); continue }
    out.push(t.nodes[id].v)
    q.push(t.nodes[id].l, t.nodes[id].r)
  }
  while (out.length && out[out.length - 1] === null) out.pop()
  return out
}
export const fmtLevel = (t) => '[' + toLevel(t).map((v) => (v === null ? 'null' : v)).join(',') + ']'

// 队列画面：items 是节点值，下标 0 是队首
export const queueView = (items, label = L('队列 queue', 'queue')) => ({ items: [...items], type: 'queue', label })
// 嵌套数组写成力扣的样子：[[3],[9,20]]
export const fmt2 = (a) => '[' + a.map((x) => '[' + x.join(',') + ']').join(',') + ']'

// 以 id 为根的子树，复制成一棵独立的树（节点下标重新编号），用来写「返回的子树」「森林里的每棵树」
export function subtreeOf(t, id) {
  const nodes = []
  const walk = (i) => {
    if (i === null) return null
    const me = nodes.length
    nodes.push({ v: t.nodes[i].v, l: null, r: null })
    nodes[me].l = walk(t.nodes[i].l)
    nodes[me].r = walk(t.nodes[i].r)
    return me
  }
  const root = id === null ? null : walk(id)
  return { nodes, root }
}
