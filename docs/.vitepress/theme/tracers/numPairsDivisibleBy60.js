// Leetcode 1010 · 总持续时间可被 60 整除的歌曲
// 故事：每首歌只看"对 60 取余"的零头。零头 a 的歌，要找零头 60−a 的搭档；小本本记着前面每种零头有几首。
import { makeRecorder, only } from './_kit.js'

export const code = `class Solution:
    def numPairsDivisibleBy60(self, time: List[int]) -> int:
        count = [0] * 60
        res = 0
        for t in time:
            mod = t % 60
            complement = (60 - mod) % 60
            res += count[complement]
            count[mod] += 1
        return res
`

export function trace({ time = [] } = {}) {
  if (!time.length) return only([], '请输入至少一个数字。')
  const { steps, snap } = makeRecorder(time.map(String))
  const count = new Map()
  let res = 0
  const book = () => [...count].sort((a, b) => a[0] - b[0]).map(([k, v]) => `余${k}×${v}`)
  const S = ({ i = null, ...o }) =>
    snap({
      right: i,
      vars: [{ name: '小本本 count', kind: 'set', value: book() }, { name: 'res', value: res }],
      ...o,
    })

  S({ line: [3, 4], say: '准备：小本本 count 记着「前面每种零头（对 60 取余）有几首歌」，一开始是空的。小R 从头往后走，每走到一首，先查本子找搭档，再把自己登记进去。' })

  const marks = {}
  time.forEach((t, i) => {
    const mod = t % 60
    const comp = (60 - mod) % 60
    const add = count.get(comp) ?? 0
    res += add
    count.set(mod, (count.get(mod) ?? 0) + 1)
    const partners = {}
    if (add > 0) time.slice(0, i).forEach((x, j) => { if (x % 60 === comp) partners[j] = 'add' })
    S({
      i, line: [5, 6, 7, 8, 9], marks: { ...marks, ...partners, [i]: 'probe' }, speaker: 'R', mood: add ? 'happy' : 'calm', moodR: add ? 'happy' : 'calm',
      say:
        `第 ${i} 首 ${t} 秒，${t} % 60 = ${mod}。要凑成 60 的倍数，搭档的零头得是 ${comp}。` +
        (add ? `小本本里零头 ${comp} 的有 ${add} 首，凑成 ${add} 对，累计 ${res} 对。` : `小本本里还没有零头 ${comp} 的，凑不成对。`) +
        `再登记：零头 ${mod} 现在有 ${count.get(mod)} 首。`,
    })
    marks[i] = 'drop'
  })

  S({ line: 10, marks, say: `走完了，答案 = ${res}。` })
  return steps
}
