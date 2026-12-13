// 链表题共用：生成 ListStage 需要的画面数据（见 components/ListStage.vue）
// nx[i] = 节点 i 的 next：下标 | null；idx 为 null 的指针不画（比如 prev = None）
export const chain = (n) => Array.from({ length: n }, (_, i) => (i + 1 < n ? i + 1 : null))
export const ptr = (name, idx) => (idx === null || idx === undefined ? null : { name, index: idx })
export const view = (nodes, nx, { marks = {}, pointers = [], hot = [], label } = {}) => ({
  list: { nodes, next: [...nx], marks, pointers: pointers.filter(Boolean), hot, label },
})
export const checkVals = (head, max = 8) => {
  if (head.length > max) return `最多 ${max} 个节点。`
  return null
}
// 从 start 沿着 nx 走一遍，得到链表里的值
export const walk = (vals, nx, start) => {
  const out = []
  let i = start
  const seen = new Set()
  while (i !== null && i !== undefined && !seen.has(i)) {
    seen.add(i)
    out.push(vals[i])
    i = nx[i]
  }
  return out
}
