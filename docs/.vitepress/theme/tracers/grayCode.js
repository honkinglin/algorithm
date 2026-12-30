// Leetcode 89 · 格雷编码
// 故事：照镜子生成：把已有的编码倒着抄一遍，前面补个 1。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def grayCode(self, n: int) -> List[int]:
        res = [0]
        for i in range(n):
            bit = 1 << i
            for x in reversed(res):
                res.append(x | bit)
        return res
`

export function trace({ n = 1 } = {}) {
  n = Number(n)
  if (!Number.isInteger(n) || n < 1 || n > 4) return only([], T('请输入 1 到 4 的整数。', 'Enter an integer from 1 to 4.'))
  const res = [0]
  const { steps, snap } = makeRecorder([])
  const show = () => res.map((x) => x.toString(2).padStart(n, '0'))
  const S = (marks, o) => snap({ cells: show(), marks, ...o })
  S({ 0: 'add' }, { line: 3, speaker: 'K', say: T('格雷编码要求相邻两个数只差一个二进制位。从 0 开始。', 'In a Gray code neighbors differ in exactly one bit. Start with 0.') })
  for (let i = 0; i < n; i++) {
    const bit = 1 << i
    const size = res.length
    for (let k = size - 1; k >= 0; k--) {
      const x = res[k]
      res.push(x | bit)
      S({ [k]: 'probe', [res.length - 1]: 'add' }, { line: [6, 7], speaker: 'K', say: T(`第 ${i + 1} 轮倒着抄：${x.toString(2).padStart(n, '0')} 的第 ${i + 1} 位置 1，得到 ${(x | bit).toString(2).padStart(n, '0')}。`, `Round ${i + 1}, mirrored: set bit ${i + 1} of ${x.toString(2).padStart(n, '0')} to get ${(x | bit).toString(2).padStart(n, '0')}.`) })
    }
  }
  S({}, { line: 8, speaker: 'K', mood: 'happy', say: T(`换回十进制。答案 = [${res.join(',')}]。`, `Back in decimal. Answer = [${res.join(',')}].`) })
  return steps
}
