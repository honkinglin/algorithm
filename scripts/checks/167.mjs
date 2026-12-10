import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/two-pointer/167.md', tracer: 'twoSumSorted', fn: 'twoSum', args: ['numbers', 'target'],
  // 题目保证恰好一个解：抽签直到满足
  gen: () => {
    for (;;) {
      const numbers = ints(2 + rnd(8), -5, 9).sort((a, b) => a - b)
      const i = rnd(numbers.length - 1), j = i + 1 + rnd(numbers.length - 1 - i)
      const target = numbers[i] + numbers[j]
      let c = 0
      for (let x = 0; x < numbers.length; x++) for (let y = x + 1; y < numbers.length; y++) if (numbers[x] + numbers[y] === target) c++
      if (c === 1) return { numbers, target }
    }
  },
  brute: ({ numbers, target }) => {
    for (let x = 0; x < numbers.length; x++) for (let y = x + 1; y < numbers.length; y++) if (numbers[x] + numbers[y] === target) return [x + 1, y + 1]
  },
}
