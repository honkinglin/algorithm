import { rnd } from './_gen.mjs'
const INF = 2147483647
export default {
  page: 'docs/zh/queue/286.md', tracer: 'wallsAndGates', fn: 'wallsAndGates', args: ['rooms'],
  gen: () => { const m = 1 + rnd(5), n = 1 + rnd(6); return { rooms: Array.from({ length: m }, () => Array.from({ length: n }, () => [-1, 0, INF, INF, INF][rnd(5)])) } },
  brute: ({ rooms }) => rooms.map((row, i) => row.map((v, j) => {
    if (v !== INF) return v
    const seen = new Set([`${i},${j}`])
    let layer = [[i, j]]
    for (let d = 0; layer.length; d++) {
      if (layer.some(([r, c]) => rooms[r][c] === 0)) return d
      const next = []
      for (const [r, c] of layer) for (const [x, y] of [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]]) if (rooms[x]?.[y] !== undefined && rooms[x][y] !== -1 && !seen.has(`${x},${y}`)) { seen.add(`${x},${y}`); next.push([x, y]) }
      layer = next
    }
    return INF
  })),
}
