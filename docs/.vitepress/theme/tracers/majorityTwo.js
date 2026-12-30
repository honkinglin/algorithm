// Leetcode 229 · 多数元素 II
// 故事：两个擂台，三个不同的人凑到一起就同归于尽。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def majorityElement(self, nums: List[int]) -> List[int]:
        a = b = None
        x = y = 0
        for v in nums:
            if v == a:
                x += 1
            elif v == b:
                y += 1
            elif x == 0:
                a, x = v, 1
            elif y == 0:
                b, y = v, 1
            else:
                x -= 1
                y -= 1
        return [c for c in (a, b) if c is not None and nums.count(c) > len(nums) // 3]
`

export function trace({ nums = [] } = {}) {
  const a0 = (Array.isArray(nums) ? nums : String(nums).split(',')).map(Number)
  if (!a0.length || a0.length > 12 || a0.some((v) => !Number.isInteger(v))) return only([], T('请输入 1 到 12 个整数。', 'Enter 1 to 12 integers.'))
  const { steps, snap } = makeRecorder(a0)
  let a = null
  let b = null
  let x = 0
  let y = 0
  const show = (c, n) => (c === null ? '-' : `${c} × ${n}`)
  const S = (marks, o) => snap({ cells: a0, marks, vars: [{ name: T('擂台 A', 'slot A'), value: show(a, x) }, { name: T('擂台 B', 'slot B'), value: show(b, y) }], ...o })
  S({}, { line: [3, 4], speaker: 'K', say: T('出现超过 n/3 次的数最多有两个，所以只要两个擂台。', 'At most two values can appear more than n/3 times, so two slots are enough.') })
  a0.forEach((v, i) => {
    let say
    let line
    let kind = 'add'
    if (v === a) { x++; line = [6, 7]; say = T(`${v} 是 A 的人，A 加 1。`, `${v} matches slot A: add 1.`) }
    else if (v === b) { y++; line = [8, 9]; say = T(`${v} 是 B 的人，B 加 1。`, `${v} matches slot B: add 1.`) }
    else if (x === 0) { a = v; x = 1; line = [10, 11]; say = T(`擂台 A 空着，${v} 上台。`, `Slot A is empty: ${v} takes it.`) }
    else if (y === 0) { b = v; y = 1; line = [12, 13]; say = T(`擂台 B 空着，${v} 上台。`, `Slot B is empty: ${v} takes it.`) }
    else { x--; y--; kind = 'drop'; line = [14, 15, 16]; say = T(`${v} 和两个擂主都不同：三个不同的数一起抵消。`, `${v} differs from both: the three distinct values cancel out.`) }
    S({ [i]: kind }, { line, speaker: 'K', say })
  })
  const need = Math.floor(a0.length / 3)
  const ans = []
  for (const c of [a, b]) {
    if (c === null) continue
    const n = a0.filter((v) => v === c).length
    const ok = n > need
    if (ok) ans.push(c)
    S(Object.fromEntries(a0.map((v, i) => [i, v === c ? (ok ? 'add' : 'warn') : null]).filter((e) => e[1])), { line: 17, speaker: 'K', say: T(`复查 ${c}：实际出现 ${n} 次，${ok ? '超过' : '不超过'} ${need}。`, `Recount ${c}: it appears ${n} times, ${ok ? 'more than' : 'not more than'} ${need}.`) })
  }
  S({}, { line: 17, speaker: 'K', mood: 'happy', say: T(`复查通过的才算数。答案 = [${ans.join(',')}]。`, `Only values that pass the recount qualify. Answer = [${ans.join(',')}].`) })
  return steps
}
