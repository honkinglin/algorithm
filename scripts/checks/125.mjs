import { rnd, str } from './_gen.mjs'
// 一半概率造出"忽略大小写和标点后是回文"的字符串，一半概率随机造
export default {
  page: 'docs/zh/two-pointer/125.md', tracer: 'isPalindrome', fn: 'isPalindrome', args: ['s'],
  gen: () => {
    let s
    if (rnd(2)) {
      const t = str('abc1', 1 + rnd(4))
      s = t + (rnd(2) ? str('a1', 1) : '') + [...t].reverse().join('')
      s = [...s].map((c) => (rnd(3) ? c : c.toUpperCase())).join('')
      if (rnd(4) === 0) s = s.slice(0, -1) + 'z'
    } else s = str('abAB1', 1 + rnd(8))
    for (let n = rnd(4); n > 0; n--) {
      const at = rnd(s.length + 1)
      s = s.slice(0, at) + str(' ,.:_', 1) + s.slice(at)
    }
    return { s }
  },
  brute: ({ s }) => {
    const t = s.toLowerCase().replace(/[^a-z0-9]/g, '')
    return t === [...t].reverse().join('')
  },
}
