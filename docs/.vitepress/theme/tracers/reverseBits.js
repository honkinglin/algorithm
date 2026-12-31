// Leetcode 190 · 颠倒二进制位
// 故事：32 个人倒过来站：先换两大半，再换小组，最后换邻座。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def reverseBits(self, n: int) -> int:
        n = ((n >> 16) | (n << 16)) & 0xffffffff
        n = ((n & 0xff00ff00) >> 8) | ((n & 0x00ff00ff) << 8)
        n = ((n & 0xf0f0f0f0) >> 4) | ((n & 0x0f0f0f0f) << 4)
        n = ((n & 0xcccccccc) >> 2) | ((n & 0x33333333) << 2)
        n = ((n & 0xaaaaaaaa) >> 1) | ((n & 0x55555555) << 1)
        return n
`

export function trace({ n = '0' } = {}) {
  n = Number(n)
  if (!Number.isInteger(n) || n < 0 || n > 0xffffffff) return only([], T('n 取 0 到 4294967295。', 'Use n from 0 to 4294967295.'))
  const { steps, snap } = makeRecorder([])
  const cells = () => n.toString(2).padStart(32, '0').match(/.{4}/g)
  const S = (marks, o) => snap({ cells: cells(), marks, vars: [{ name: 'n', value: n }], ...o })
  S({}, { line: 2, speaker: 'K', say: T('32 位分成 8 格，每格 4 位。', 'The 32 bits are shown as 8 cells of 4 bits.') })
  const halves = (w) => Object.fromEntries(Array.from({ length: 8 }, (_, i) => [i, Math.floor(i / w) % 2 ? 'add' : 'probe']))
  n = ((n >>> 16) | (n << 16)) >>> 0
  S(halves(4), { line: 3, speaker: 'K', say: T('左右两半（各 16 位）整体对调。', 'Swap the two 16-bit halves.') })
  const step = (mask, s) => { n = (((n & mask) >>> s) | ((n & (~mask >>> 0)) << s)) >>> 0 }
  step(0xff00ff00, 8)
  S(halves(2), { line: 4, speaker: 'K', say: T('每一半里，相邻的 8 位块对调。', 'Inside each half, swap neighboring 8-bit blocks.') })
  step(0xf0f0f0f0, 4)
  S(halves(1), { line: 5, speaker: 'K', say: T('每一对格子对调（4 位一换）。', 'Swap the cells in each pair (4 bits at a time).') })
  step(0xcccccccc, 2)
  S({}, { line: 6, speaker: 'K', say: T('每格里前 2 位和后 2 位对调。', 'Inside each cell, swap the first two bits with the last two.') })
  step(0xaaaaaaaa, 1)
  S({}, { line: 7, speaker: 'K', say: T('最后相邻两位对调。', 'Finally swap neighboring bits.') })
  S({}, { line: 8, speaker: 'K', mood: 'happy', say: T(`32 位完全倒过来了。答案 = ${n}。`, `All 32 bits are reversed. Answer = ${n}.`) })
  return steps
}
