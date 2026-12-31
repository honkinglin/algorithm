// Leetcode 389 · 找不同
// 故事：异或是成对抵消的开关，最后亮着的就是多出来的字母。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def findTheDifference(self, s: str, t: str) -> str:
        x = 0
        for ch in s + t:
            x ^= ord(ch)
        return chr(x)
`

export function trace({ s = '', t = '' } = {}) {
  s = String(s)
  t = String(t)
  const extra = [...t]
  const miss = [...s].some((ch) => { const i = extra.indexOf(ch); if (i < 0) return true; extra.splice(i, 1); return false })
  if (!/^[a-z]{0,6}$/.test(s) || !/^[a-z]+$/.test(t) || miss || extra.length !== 1) return only([], T('s 是 0 到 6 个小写字母，t 是打乱后多加一个字母。', 's is 0 to 6 lowercase letters; t is s shuffled with one extra letter.'))
  const cells = [...s, ...t]
  const { steps, snap } = makeRecorder(cells)
  let x = 0
  const odd = () => {
    const out = []
    for (let k = 0; k < 26; k++) {
      const ch = String.fromCharCode(97 + k)
      if (cells.slice(0, seen).filter((c) => c === ch).length % 2) out.push(ch)
    }
    return out.join(' ') || '-'
  }
  let seen = 0
  const S = (o) => snap({ cells, vars: [{ name: 'x', value: x }, { name: T('落单', 'unpaired'), value: odd() }], ...o })
  S({ line: 3, speaker: 'K', say: T('把两个字符串接起来。同一个字母异或两次会抵消。', 'Join both strings. XOR-ing the same letter twice cancels it.') })
  cells.forEach((ch, i) => {
    x ^= ch.charCodeAt(0)
    seen = i + 1
    S({ line: [4, 5], marks: { [i]: 'probe' }, speaker: 'K', say: T(`异或 ${ch}。`, `XOR in ${ch}.`) })
  })
  S({ line: 6, speaker: 'K', mood: 'happy', say: T(`成对的都抵消了。答案 = ${String.fromCharCode(x)}。`, `All pairs cancelled. Answer = ${String.fromCharCode(x)}.`) })
  return steps
}
