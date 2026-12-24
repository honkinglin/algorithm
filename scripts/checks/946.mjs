import { rnd } from './_gen.mjs'
const shuffle = (a) => [...a].sort(() => Math.random() - 0.5)
export default {
  page: 'docs/zh/stack/946.md', tracer: 'validateStack', fn: 'validateStackSequences', args: ['pushed', 'popped'],
  gen: () => { const pushed = shuffle([1, 2, 3, 4, 5, 6]).slice(0, 1 + rnd(6)); return { pushed, popped: shuffle(pushed) } },
  brute: ({ pushed, popped }) => {
    const go = (i, st, j) => (j === popped.length ? true : (st.length && st.at(-1) === popped[j] && go(i, st.slice(0, -1), j + 1)) || (i < pushed.length && go(i + 1, [...st, pushed[i]], j)))
    return !!go(0, [], 0)
  },
}
