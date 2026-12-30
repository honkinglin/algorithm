// Leetcode 697 · 数组的度
// 故事：每个数记下第一次露面和出现次数，票数最多的比谁的活动范围最短。
import { makeRecorder, only, win } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def findShortestSubArray(self, nums: List[int]) -> int:
        first, cnt = {}, {}
        deg = best = 0
        for i, v in enumerate(nums):
            first.setdefault(v, i)
            cnt[v] = cnt.get(v, 0) + 1
            size = i - first[v] + 1
            if cnt[v] > deg:
                deg, best = cnt[v], size
            elif cnt[v] == deg:
                best = min(best, size)
        return best
`

export function trace({ nums = [] } = {}) {
  const a = (Array.isArray(nums) ? nums : String(nums).split(',')).map(Number)
  if (!a.length || a.length > 12 || a.some((v) => !Number.isInteger(v))) return only([], T('请输入 1 到 12 个整数。', 'Enter 1 to 12 integers.'))
  const { steps, snap } = makeRecorder(a)
  const first = new Map()
  const cnt = new Map()
  let deg = 0
  let best = 0
  const S = (o) => snap({ cells: a, vars: [{ name: 'cnt', kind: 'map', value: [...cnt] }, { name: 'deg', value: deg }, { name: 'best', value: best }], ...o })
  S({ line: [3, 4], speaker: 'K', say: T('度是出现最多的次数。要找和整个数组度相同的最短子数组。', 'The degree is the top frequency. Find the shortest subarray with the same degree.') })
  a.forEach((v, i) => {
    if (!first.has(v)) first.set(v, i)
    cnt.set(v, (cnt.get(v) || 0) + 1)
    const c = cnt.get(v)
    const size = i - first.get(v) + 1
    let say
    let line
    if (c > deg) { deg = c; best = size; line = [9, 10]; say = T(`${v} 出现第 ${c} 次，超过原来的度，最短长度改为 ${size}。`, `${v} reaches ${c}, a new degree; the shortest length becomes ${size}.`) }
    else if (c === deg) { const shorter = size < best; best = Math.min(best, size); line = [11, 12]; say = T(`${v} 追平了度 ${deg}，它的范围长 ${size}${shorter ? '，更短' : ''}。`, `${v} ties degree ${deg} with a span of ${size}${shorter ? ', which is shorter' : ''}.`) }
    else { line = [6, 7, 8]; say = T(`${v} 出现 ${c} 次，还没达到度 ${deg}。`, `${v} has ${c}, still below degree ${deg}.`) }
    S({ window: win(first.get(v), i), marks: { [i]: c === deg ? 'add' : 'probe' }, line, speaker: 'K', say })
  })
  S({ line: 13, speaker: 'K', mood: 'happy', say: T(`最短长度。答案 = ${best}。`, `The shortest length. Answer = ${best}.`) })
  return steps
}
