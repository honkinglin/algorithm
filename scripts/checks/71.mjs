import { rnd, str } from './_gen.mjs'
const want = (p) => { const st = []; for (const x of p.split('/')) { if (x === '' || x === '.') continue; if (x === '..') st.pop(); else st.push(x) } return '/' + st.join('/') }
const seg = () => ['a', 'b', 'c', '.', '..', '..', '...', ''][rnd(8)]
export default {
  page: 'docs/zh/stack/71.md', tracer: 'simplifyPath', fn: 'simplifyPath', args: ['path'],
  gen: () => ({ path: '/' + Array.from({ length: 1 + rnd(6) }, seg).join('/') }),
  brute: ({ path }) => want(path),
}
