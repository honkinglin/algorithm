import { rnd } from './_gen.mjs'
const v = () => Array.from({ length: 1 + rnd(4) }, () => (rnd(4) === 0 ? '0' : '') + rnd(3)).join('.')
export default {
  page: 'docs/zh/string/165.md', tracer: 'compareVersion', fn: 'compareVersion', args: ['version1', 'version2'],
  gen: () => ({ version1: v(), version2: v() }),
  brute: ({ version1, version2 }) => { const a = version1.split('.').map(Number); const b = version2.split('.').map(Number); while (a.length < b.length) a.push(0); while (b.length < a.length) b.push(0); for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return Math.sign(a[i] - b[i]); return 0 },
}
