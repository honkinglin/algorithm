import { rnd, ints } from './_gen.mjs'
const works = (gas, cost, s) => { let t = 0; for (let k = 0; k < gas.length; k++) { const i = (s + k) % gas.length; t += gas[i] - cost[i]; if (t < 0) return false } return true }
export default {
  page: 'docs/zh/array/134.md', tracer: 'canCompleteCircuit', fn: 'canCompleteCircuit', args: ['gas', 'cost'],
  gen: () => { const n = 1 + rnd(8); return { gas: ints(n, 0, 5), cost: ints(n, 0, 5) } },
  // 有多个可行起点时题目不会出现，这里只要求返回的起点确实能跑完
  valid: ({ gas, cost }, got) => (got === -1 ? !gas.some((_, s) => works(gas, cost, s)) : works(gas, cost, got)),
  brute: ({ gas, cost }) => gas.findIndex((_, s) => works(gas, cost, s)),
}
