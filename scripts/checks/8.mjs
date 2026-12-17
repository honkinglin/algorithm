import { rnd, str } from './_gen.mjs'
export default {
  page: 'docs/zh/string/8.md', tracer: 'myAtoi', fn: 'myAtoi', args: ['s'],
  gen: () => {
    const r = rnd(4)
    if (r === 0) return { s: str('0123456789', 1 + rnd(13)) }
    if (r === 1) return { s: (' '.repeat(rnd(3)) + ['-', '+', ''][rnd(3)] + str('0123456789', 1 + rnd(11)) + str(' ab-', rnd(3))).slice(0, 14) }
    return { s: str(' -+0123456789ab', rnd(14)) }
  },
  brute: ({ s }) => { const m = /^ *([+-]?\d+)/.exec(s); if (!m) return 0; const v = Number(m[1]); return Math.max(-(2 ** 31), Math.min(2 ** 31 - 1, v)) || 0 },
}
