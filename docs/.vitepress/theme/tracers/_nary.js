// N 叉树（589 / 590）：输入是力扣的层序格式，如 "1,null,3,2,4,null,5,6"
export function parseNary(input) {
  const a = Array.isArray(input) ? input : String(input ?? '').split(',').map((s) => s.trim()).filter(Boolean).map((s) => (s === 'null' ? null : Number(s)))
  if (a.some((x) => x !== null && !Number.isInteger(x)) || (a.length && (a[0] === null || (a.length > 1 && a[1] !== null)))) return null
  const nodes = []
  if (!a.length) return { nodes, root: null }
  const make = (v) => nodes.push({ v, c: [] }) - 1
  const q = [make(a[0])]
  let i = 2
  for (let h = 0; h < q.length && i < a.length; h++) {
    while (i < a.length && a[i] !== null) { const id = make(a[i++]); nodes[q[h]].c.push(id); q.push(id) }
    i++
  }
  return { nodes, root: 0 }
}
