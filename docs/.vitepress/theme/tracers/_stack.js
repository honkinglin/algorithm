// 栈题共用：把「已处理的格子 + 栈里现在的内容」摆成一幅画
// cells：字符数组；st：栈里装的是 cells 的下标；done：已经处理完（不在栈里）的下标
export function sv(cells, st, done, cur = {}, top = {}) {
  const m = {}
  done.forEach((i) => { m[i] = 'drop' })
  st.forEach((i) => { m[i] = 'add' })
  return { marks: { ...m, ...cur }, stack: { items: st.map((i) => cells[i]), marks: top } }
}
export const K = (i) => (i === null ? [] : [{ name: 'K', index: i }])
export const show = (items) => `[${items.join(' ')}]`
export const text = (items) => (items.length ? items.join('') : '空字符串')
