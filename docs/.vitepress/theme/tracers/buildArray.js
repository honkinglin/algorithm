// Leetcode 1441 · 用栈操作构建数组
// 故事：传送带依次送来 1、2、3……。小K要拼出 target：要的数字留下（Push），不要的先 Push 再 Pop 扔掉。
import { makeRecorder, only } from './_kit.js'
import { K } from './_stack.js'

export const code = `class Solution:
    def buildArray(self, target: List[int], n: int) -> List[str]:
        curr = 1
        res = []
        for num in target:
            while curr < num:
                res.append('Push')
                res.append('Pop')
                curr += 1
            res.append('Push')
            curr += 1
        return res
`

export function trace({ target = [], n = 0 } = {}) {
  if (!target.length) return only([], '请输入至少一个数字（从小到大，不重复）。')
  if (n > 12 || n < 1) return only([], 'n 要在 1 到 12 之间。')
  if (target.some((v, i) => v < 1 || (i && v <= target[i - 1]))) return only([], 'target 要严格递增的正整数。')
  if (target[target.length - 1] > n) return only([], 'target 里的数字不能超过 n。')
  const cells = Array.from({ length: n }, (_, i) => String(i + 1))
  const want = new Set(target)
  const { steps, snap } = makeRecorder(cells)
  const res = []
  const built = []
  const marksBase = (extra = {}) => {
    const m = {}
    for (const v of want) m[v - 1] = 'ext'
    return { ...m, ...extra }
  }
  const S = (i, o) => snap({ pointers: K(i), vars: [{ name: 'curr', value: i === null ? 1 : i + 1 }, { name: 'res', value: res.join(',') || '（空）' }], ...o })
  const kept = []
  const dropped = []
  const mk = (cur) => {
    const m = marksBase()
    kept.forEach((v) => { m[v - 1] = 'add' })
    dropped.forEach((v) => { m[v - 1] = 'drop' })
    return cur === null ? m : { ...m, [cur - 1]: 'probe' }
  }
  S(null, { marks: mk(null), stack: { items: [...built], marks: {} }, line: [3, 4], speaker: 'K', say: `传送带会依次送来 1 到 ${n}。虚线圈出来的是 target 里要的数字。我要拼出 [${target.join(',')}]，每次只能 Push（接住新数字放进栈）或 Pop（拿走栈顶）。` })
  let curr = 1
  for (const num of target) {
    while (curr < num) {
      res.push('Push', 'Pop')
      dropped.push(curr)
      S(curr - 1, { marks: mk(curr), stack: { items: [...built, curr], marks: { [built.length]: 'drop' } }, line: [5, 6, 7, 8, 9], speaker: 'K', mood: 'surprised', say: `${curr} 不是 target 里要的：先 Push 接住，再马上 Pop 扔掉，栈里还是原样。` })
      curr++
    }
    res.push('Push')
    built.push(curr)
    kept.push(curr)
    S(curr - 1, { marks: mk(curr), stack: { items: [...built], marks: { [built.length - 1]: 'add' } }, line: [5, 10, 11], speaker: 'K', mood: 'happy', say: `${curr} 正是要的：Push 接住，留在栈里。` })
    curr++
  }
  snap({
    pointers: [], marks: mk(null), stack: { items: [...built], marks: {} }, vars: [{ name: 'res', value: res.join(',') }], line: 12, speaker: 'K', mood: 'happy',
    say: `栈里已经是 [${target.join(',')}]，不用再读后面的数字了。答案 = [${res.map((x) => `"${x}"`).join(',')}]。`,
  })
  return steps
}
