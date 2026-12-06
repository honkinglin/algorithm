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
