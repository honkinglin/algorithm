// Leetcode 93 · 复原 IP 地址
// 故事：给一串数字切三刀，切成四段，每段都得像一个合法的门牌号。
import { makeRecorder, only } from './_kit.js'
import { makeSearch, J } from './_backtrack.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def restoreIpAddresses(self, s: str) -> List[str]:
        res, path = [], []
        def dfs(i):
            if len(path) == 4:
                if i == len(s):
                    res.append('.'.join(path))
                return
            for j in range(i + 1, min(i + 4, len(s) + 1)):
                seg = s[i:j]
                if int(seg) > 255 or (len(seg) > 1 and seg[0] == '0'):
                    break
                path.append(seg)
                dfs(j)
                path.pop()
        dfs(0)
        return res
`

export function trace({ s = '' } = {}) {
  s = String(s)
  if (!/^\d{1,7}$/.test(s)) return only([], T('请输入 1 到 7 位数字。', 'Enter 1 to 7 digits.'))
  const { steps, snap } = makeRecorder([])
  const S = makeSearch(s)
  const res = []
  const path = []
  const put = (o) => { if (steps.length < 40) snap({ ...S.view(o.kind), ...o }) }
  put({ line: [3, 4], speaker: 'K', say: T(`要把 "${s}" 切成 4 段，每段 0 到 255，不能有多余的前导 0。`, `Cut "${s}" into 4 parts, each 0 to 255 with no extra leading zero.`) })
  const dfs = (i) => {
    if (path.length === 4) {
      if (i === s.length) {
        res.push(path.join('.'))
        S.record(path.join('.'))
        put({ kind: 'add', line: [5, 6, 7], speaker: 'K', mood: 'happy', say: T(`4 段刚好用完，记下 ${path.join('.')}。`, `Four parts use every digit: record ${path.join('.')}.`) })
      } else {
        S.mark('conflict')
        put({ kind: 'conflict', line: [5, 6, 8], speaker: 'K', say: T('切了 4 段还有数字剩下，不行。', 'Four parts but digits remain, so it fails.') })
      }
      return
    }
    for (let j = i + 1; j < Math.min(i + 4, s.length + 1); j++) {
      const seg = s.slice(i, j)
      if (Number(seg) > 255 || (seg.length > 1 && seg[0] === '0')) {
        S.leaf(seg, 'conflict', '✗')
        put({ line: [11, 12], speaker: 'K', say: T(`${seg} 不合法，再切长也一样不合法。`, `${seg} is not allowed, and longer cuts are not either.`) })
        break
      }
      path.push(seg)
      const lead = S.enter(seg)
      put({ line: [13, 14], speaker: 'K', say: T(`${lead}第 ${path.length} 段切 ${seg}。`, `${lead}Part ${path.length} is ${seg}.`) })
      dfs(j)
      S.leave()
      path.pop()
    }
  }
  dfs(0)
  snap({ ...S.view('warn'), line: [16, 17], speaker: 'K', mood: 'happy', say: T(`所有切法都试过了。答案 = ${J(res)}。`, `Every cut was tried. Answer = ${J(res)}.`) })
  return steps
}
