// Leetcode 202 · 快乐数
// 故事：把数字不断替换成"各位平方和"，得到一条数字链：19 → 82 → 68 → 100 → 1 …
// 格子就是这条链。小L（慢）每次走一格，小R（快）每次走两格：
// 链子通到 1，小R 会先到 1；链子绕圈，小R 会在圈里追上小L。
import { makeRecorder, only } from './_kit.js'

export const code = `class Solution:
    def isHappy(self, n: int) -> bool:
        def next(num):
            s = 0
            while num > 0:
                s += (num % 10) ** 2
                num //= 10
            return s
        slow, fast = n, next(n)
        while fast != 1 and slow != fast:
            slow = next(slow)
            fast = next(next(fast))
        return fast == 1
`

const next = (x) => {
  let s = 0
  while (x > 0) { const d = x % 10; s += d * d; x = Math.floor(x / 10) }
  return s
}

export function trace({ n = 1 } = {}) {
  if (!(n >= 1)) return only([String(n)], 'n 要是正整数。')
  const seq = [n]
  const at = (i) => {
    while (seq.length <= i) seq.push(next(seq[seq.length - 1]))
    return seq[i]
  }
  let si = 0
  let fi = 1
  const { steps, snap } = makeRecorder([String(n)])
  const S = (o) => {
    const upto = Math.max(si, fi)
    at(upto)
    snap({
      cells: seq.slice(0, upto + 1).map(String),
      pointers: [{ name: 'L', index: si, mood: o.moodL }, { name: 'R', index: fi, mood: o.moodR }],
      vars: [{ name: 'slow', value: seq[si] }, { name: 'fast', value: seq[fi] }],
      ...o,
    })
  }
  const digits = (x) => String(x).split('').map((d) => `${d}²`).join(' + ')

  S({
    line: 9, marks: {},
    say: `准备：数字链从 ${n} 出发（${n} → ${at(1)} → …）。小L（slow）站在第 0 格 ${n}，小R（fast）已经先走了一步，站在第 1 格 ${at(1)}。${at(1)} 是 ${n} 的各位平方和（${digits(n)}）。`,
  })

  while (at(fi) !== 1 && at(si) !== at(fi)) {
    const a = at(si)
    const f0 = at(fi)
    si += 1
    fi += 2
    const f1 = at(fi - 1)
    const f2 = at(fi)
    const happy = f2 === 1
    const meet = at(si) === f2
    S({
      line: [10, 11, 12],
      marks: happy ? { [fi]: 'add' } : meet ? { [si]: 'conflict', [fi]: 'conflict' } : {},
      speaker: 'R', mood: happy ? 'happy' : meet ? 'surprised' : 'calm', moodL: meet ? 'surprised' : 'calm', moodR: happy ? 'happy' : meet ? 'surprised' : 'calm',
      say:
        `小L 走一步：${a} → ${at(si)}；小R 走两步：${f0} → ${f1} → ${f2}。` +
        (happy ? '小R 先走到了 1！' : meet ? `两人站在了同一个数 ${f2} 上——小R 在圈里追上了小L。` : '还没到 1，也没相遇，继续。'),
    })
  }

  const ok = at(fi) === 1
  S({
    line: 13, marks: ok ? { [fi]: 'add' } : { [si]: 'conflict', [fi]: 'conflict' },
    say: ok
      ? `链子通到了 1（之后永远是 1），所以 ${n} 是快乐数，答案 = true。`
      : `快慢指针在 ${at(fi)} 相遇，说明数字链在绕圈、永远到不了 1，所以 ${n} 不是快乐数，答案 = false。`,
  })
  return steps
}
