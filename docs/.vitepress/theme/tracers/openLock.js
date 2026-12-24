// Leetcode 752 · 打开转盘锁
// 故事：每次把一个轮子拨一格，避开死锁密码，一圈一圈往外试。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def openLock(self, deadends: List[str], target: str) -> int:
        dead = set(deadends)
        if "0000" in dead:
            return -1
        q = deque([("0000", 0)])
        seen = {"0000"}
        while q:
            s, d = q.popleft()
            if s == target:
                return d
            for i in range(4):
                for step in (1, -1):
                    t = s[:i] + str((int(s[i]) + step) % 10) + s[i + 1:]
                    if t not in seen and t not in dead:
                        seen.add(t)
                        q.append((t, d + 1))
        return -1
`

const parse = (v) => (Array.isArray(v) ? v : String(v ?? '').split(/[,;，；\s]+/).filter(Boolean))

export function trace({ deadends = [], target = '' } = {}) {
  const dead = parse(deadends)
  if (!/^\d{4}$/.test(target) || dead.length > 12 || dead.some((s) => !/^\d{4}$/.test(s))) return only([], T('target 是 4 位数字，deadends 是最多 12 个 4 位数字。', 'target is 4 digits and deadends holds at most 12 four-digit codes.'))
  const deadSet = new Set(dead)
  const { steps, snap } = makeRecorder(target.split(''))
  const sample = (a) => a.slice(0, 5).concat(a.length > 5 ? [`+${a.length - 5}`] : [])
  const S = (layer, o) => snap({ stack: { type: 'queue', items: sample(layer), label: T('这一圈', 'ring') }, vars: [{ name: 'deadends', value: dead.join(' ') || '-' }], ...o })
  if (deadSet.has('0000')) {
    S([], { line: [4, 5], speaker: 'K', mood: 'surprised', say: T('起点 0000 就是死锁密码，一步也动不了。答案 = -1。', 'The start 0000 is a deadend, so we cannot move at all. Answer = -1.') })
    return steps
  }
  S(['0000'], { line: [6, 7], speaker: 'K', say: T(`上面是目标密码。从 0000 开始，每步拨动一个轮子一格，避开死锁。`, `The cells show the target. Start at 0000, turn one wheel by one notch per move, and avoid deadends.`) })
  let layer = ['0000']
  const seen = new Set(layer)
  let d = 0
  while (layer.length) {
    if (layer.includes(target)) {
      S([target], { line: [10, 11], speaker: 'K', mood: 'happy', say: T(`第 ${d} 圈里有 ${target}。答案 = ${d}。`, `${target} appears in ring ${d}. Answer = ${d}.`) })
      return steps
    }
    const next = []
    for (const s of layer) {
      for (let i = 0; i < 4; i++) {
        for (const step of [1, -1]) {
          const t = s.slice(0, i) + ((Number(s[i]) + step + 10) % 10) + s.slice(i + 1)
          if (!seen.has(t) && !deadSet.has(t)) { seen.add(t); next.push(t) }
        }
      }
    }
    d++
    layer = next
    if (next.length && (d <= 6 || d % 4 === 0 || next.includes(target))) S(next, { line: [12, 13, 14, 15, 16, 17], speaker: 'K', say: T(`拨到第 ${d} 步：新出现 ${next.length} 个密码。`, `After ${d} move${d === 1 ? '' : 's'}: ${next.length} new codes.`) })
  }
  S([], { line: 18, speaker: 'K', mood: 'surprised', say: T('能试的都试完了，到不了。答案 = -1。', 'Every reachable code was tried. Answer = -1.') })
  return steps
}
