// 回溯题共用：把递归画成一棵「决策树」。
// 树上每个节点 = 一次选择（边上的标签写在节点里），根是「还没选」。当前节点橙色，从根到当前的路径黄色，
// 记录了答案的节点绿色，被剪枝 / 走不通的红色。已经找到的答案放在数组里（cells）。
// 用法：const S = makeSearch(snap)；
//   const back = S.enter('c')   进入一个选择（返回「撤销了几步」的开场白），之后 snap({ ...S.view(), ... })，递归完调用 S.leave()
//   S.record('ad')              记录一个答案（当前节点变绿）
//   S.leaf('9', 'conflict', '超')  在当前节点下挂一个不再往下走的小节点（剪枝），不进入它
import { T } from './_lang.js'

export function makeSearch(root = '∅') {
  const nodes = [{ v: root, c: [] }]
  const status = {}
  const notes = {}
  const path = [0]
  const answers = []
  let popped = 0
  let last = -1
  const cur = () => path[path.length - 1]
  const take = () => {
    const t = popped === 0 ? '' : popped === 1 ? T('撤销上一个选择，', 'Undo the last choice, ') : T(`连续撤销 ${popped} 个选择，退回到上一个还有选项的地方，`, `Undo ${popped} choices in a row and go back to the last place that still has options, `)
    popped = 0
    return t
  }
  return {
    answers,
    depth: () => path.length - 1,
    take,
    enter(label, kind, note) {
      const id = nodes.length
      nodes.push({ v: label, c: [] })
      nodes[cur()].c.push(id)
      path.push(id)
      if (kind) status[id] = kind
      if (note !== undefined) notes[id] = note
      return take()
    },
    leave() { path.pop(); popped++ },
    leaf(label, kind = 'conflict', note) {
      const id = nodes.length
      nodes.push({ v: label, c: [] })
      nodes[cur()].c.push(id)
      status[id] = kind
      if (note !== undefined) notes[id] = note
      return id
    },
    mark(kind, note) { status[cur()] = kind; if (note !== undefined) notes[cur()] = note },
    record(text) {
      answers.push(text)
      last = answers.length - 1
      status[cur()] = 'add'
      notes[cur()] = '✓'
    },
    view(kind = 'probe') {
      const marks = { ...status }
      path.forEach((id) => { if (!marks[id]) marks[id] = 'warn' })
      marks[cur()] = status[cur()] || kind
      return {
        cells: answers.slice(),
        marks: last >= 0 ? { [last]: 'add' } : {},
        tree: { nodes: nodes.map((n) => ({ v: n.v, c: [...n.c] })), root: 0, marks, notes: { ...notes } },
      }
    },
  }
}
export const J = (x) => JSON.stringify(x)
