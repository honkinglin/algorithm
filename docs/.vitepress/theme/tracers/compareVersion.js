// Leetcode 165 · 比较版本号
// 故事：两个版本号一段一段比，短的那个后面补 0。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def compareVersion(self, version1: str, version2: str) -> int:
        a = version1.split('.')
        b = version2.split('.')
        for i in range(max(len(a), len(b))):
            x = int(a[i]) if i < len(a) else 0
            y = int(b[i]) if i < len(b) else 0
            if x != y:
                return 1 if x > y else -1
        return 0
`

export function trace({ version1 = '', version2 = '' } = {}) {
  const ok = (s) => /^\d{1,4}(\.\d{1,4}){0,5}$/.test(s)
  version1 = String(version1)
  version2 = String(version2)
  if (!ok(version1) || !ok(version2)) return only([], T('请输入形如 1.02.3 的版本号，最多 6 段。', 'Enter versions such as 1.02.3 with at most 6 parts.'))
  const a = version1.split('.')
  const b = version2.split('.')
  const n = Math.max(a.length, b.length)
  const { steps, snap } = makeRecorder([])
  const table = (col, kind) => {
    const m = col === null ? {} : { [col]: kind }
    const row = (label, v) => ({ label, cells: Array.from({ length: n }, (_, i) => (i < v.length ? v[i] : '·')), marks: m })
    return { cols: Array.from({ length: n }, (_, i) => i), rows: [row('v1', a), row('v2', b)] }
  }
  const S = (col, kind, o) => snap({ cells: [], table: table(col, kind), ...o })
  S(null, null, { line: [3, 4], speaker: 'K', say: T('按点号切开，每段当整数比，前导零不影响。', 'Split on dots and compare each part as an integer; leading zeros do not matter.') })
  for (let i = 0; i < n; i++) {
    const x = i < a.length ? Number(a[i]) : 0
    const y = i < b.length ? Number(b[i]) : 0
    if (x !== y) {
      const ans = x > y ? 1 : -1
      S(i, 'conflict', { line: [8, 9], speaker: 'K', mood: 'happy', say: T(`第 ${i} 段：${x} ${x > y ? '大于' : '小于'} ${y}，胜负已分。答案 = ${ans}。`, `Part ${i}: ${x} is ${x > y ? 'greater' : 'less'} than ${y}, decided. Answer = ${ans}.`) })
      return steps
    }
    S(i, 'add', { line: [6, 7, 8], speaker: 'K', say: T(`第 ${i} 段都是 ${x}，看下一段。`, `Part ${i} is ${x} on both sides; move on.`) })
  }
  S(null, null, { line: 10, speaker: 'K', say: T('每一段都相等。答案 = 0。', 'Every part is equal. Answer = 0.') })
  return steps
}
