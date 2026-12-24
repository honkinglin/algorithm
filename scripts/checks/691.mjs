import { rnd, str } from './_gen.mjs'
export default {
  page: 'docs/zh/dynamic-programming/691.md', tracer: 'stickersWord', fn: 'minStickers', args: ['stickers', 'target'],
  gen: () => ({ stickers: Array.from({ length: 1 + rnd(4) }, () => str('abcd', 1 + rnd(4))), target: str('abcd', 1 + rnd(6)) }),
  brute: ({ stickers, target }) => {
    const need = [...target]
    let layer = [need.join('')]
    for (let n = 1; n <= 7; n++) {
      const next = new Set()
      for (const rest of layer) for (const s of stickers) { const pool = [...s]; const left = [...rest].filter((c) => { const i = pool.indexOf(c); if (i < 0) return true; pool.splice(i, 1); return false }).join(''); if (!left) return n; next.add(left) }
      layer = [...next]
    }
    return -1
  },
}
