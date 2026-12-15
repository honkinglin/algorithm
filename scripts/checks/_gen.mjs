// 检查文件共用的随机输入工具
export const rnd = (n) => Math.floor(Math.random() * n)
// 从字符集里随机取 n 个字符
export const str = (chars, n) => Array.from({ length: n }, () => chars[rnd(chars.length)]).join('')
// n 个 [lo, hi] 之间的随机整数
export const ints = (n, lo, hi) => Array.from({ length: n }, () => lo + rnd(hi - lo + 1))
// 所有子数组的 [起点, 终点]（闭区间）
export const ranges = (n) => {
  const r = []
  for (let i = 0; i < n; i++) for (let j = i; j < n; j++) r.push([i, j])
  return r
}
export const sum = (a) => a.reduce((x, y) => x + y, 0)
// 随机二叉树，返回力扣的层序数组（缺的孩子是 null，末尾的 null 去掉）。n 是节点个数的上限
export const randTree = (maxN, lo = 1, hi = 9) => {
  const n = rnd(maxN + 1)
  if (!n) return []
  const nodes = [{ v: lo + rnd(hi - lo + 1), l: null, r: null }]
  while (nodes.length < n) {
    const p = nodes[rnd(nodes.length)]
    const side = rnd(2) ? 'l' : 'r'
    if (p[side] === null) { nodes.push({ v: lo + rnd(hi - lo + 1), l: null, r: null }); p[side] = nodes.length - 1 }
  }
  const out = []
  const q = [0]
  while (q.length) {
    const id = q.shift()
    if (id === null) { out.push(null); continue }
    out.push(nodes[id].v)
    q.push(nodes[id].l, nodes[id].r)
  }
  while (out.length && out[out.length - 1] === null) out.pop()
  return out
}

// 随机二叉搜索树（值互不相同），返回力扣的层序数组。n 是节点个数的上限，值取自 [lo, hi]
export const randBST = (maxN, lo = 1, hi = 30) => {
  const n = Math.min(rnd(maxN + 1), hi - lo + 1)
  if (!n) return []
  const pool = Array.from({ length: hi - lo + 1 }, (_, i) => lo + i)
  const vals = []
  while (vals.length < n) vals.push(pool.splice(rnd(pool.length), 1)[0])
  const nodes = [{ v: vals[0], l: null, r: null }]
  for (const v of vals.slice(1)) {
    let cur = 0
    for (;;) {
      const side = v < nodes[cur].v ? 'l' : 'r'
      if (nodes[cur][side] === null) { nodes.push({ v, l: null, r: null }); nodes[cur][side] = nodes.length - 1; break }
      cur = nodes[cur][side]
    }
  }
  const out = []
  const q = [0]
  while (q.length) {
    const id = q.shift()
    if (id === null) { out.push(null); continue }
    out.push(nodes[id].v)
    q.push(nodes[id].l, nodes[id].r)
  }
  while (out.length && out[out.length - 1] === null) out.pop()
  return out
}
