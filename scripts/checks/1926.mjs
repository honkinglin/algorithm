import { rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/queue/1926.md', tracer: 'nearestExit', fn: 'nearestExit', args: ['maze', 'entrance'],
  gen: () => { const m = 1 + rnd(5); const n = 1 + rnd(6); const maze = Array.from({ length: m }, () => Array.from({ length: n }, () => (rnd(4) ? '.' : '+'))); const entrance = [rnd(m), rnd(n)]; maze[entrance[0]][entrance[1]] = '.'; return { maze, entrance } },
  brute: ({ maze, entrance: [sr, sc] }) => {
    const m = maze.length, n = maze[0].length
    const d = maze.map((r) => r.map(() => Infinity))
    d[sr][sc] = 0
    for (let t = 0; t < m * n; t++) for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) if (maze[i][j] === '.') for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) d[i][j] = Math.min(d[i][j], (d[i + a]?.[j + b] ?? Infinity) + 1)
    let best = Infinity
    for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) if ((i === 0 || j === 0 || i === m - 1 || j === n - 1) && !(i === sr && j === sc)) best = Math.min(best, d[i][j])
    return best === Infinity ? -1 : best
  },
}
