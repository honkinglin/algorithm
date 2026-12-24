import { rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/queue/1687.md', tracer: 'boxDelivering', fn: 'boxDelivering', args: ['boxes', 'portsCount', 'maxBoxes', 'maxWeight'],
  gen: () => { const maxWeight = 3 + rnd(6); return { boxes: Array.from({ length: 1 + rnd(8) }, () => [1 + rnd(3), 1 + rnd(3)]), portsCount: 3, maxBoxes: 1 + rnd(4), maxWeight } },
  brute: ({ boxes, maxBoxes, maxWeight }) => {
    const n = boxes.length
    const go = (i) => {
      if (i === n) return 0
      let best = Infinity, w = 0, trips = 2
      for (let j = i; j < n && j - i < maxBoxes; j++) {
        w += boxes[j][1]
        if (w > maxWeight) break
        if (j > i && boxes[j][0] !== boxes[j - 1][0]) trips++
        best = Math.min(best, trips + go(j + 1))
      }
      return best
    }
    return go(0)
  },
}
