import { rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/difference-array/850.md', tracer: 'rectangleArea', fn: 'rectangleArea', args: ['rectangles'],
  gen: () => ({ rectangles: Array.from({ length: 1 + rnd(5) }, () => { const x = rnd(8), y = rnd(8); return [x, y, x + 1 + rnd(5), y + 1 + rnd(5)] }) }),
  brute: ({ rectangles }) => { const s = new Set(); for (const [a, b, c, d] of rectangles) for (let x = a; x < c; x++) for (let y = b; y < d; y++) s.add(x * 100 + y); return s.size },
}
