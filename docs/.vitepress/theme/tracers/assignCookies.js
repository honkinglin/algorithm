// Leetcode 455 · 分发饼干
// 故事：饼干从小到大递过去，能喂饱当前胃口最小的孩子就给他。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def findContentChildren(self, g: List[int], s: List[int]) -> int:
        g.sort()
        s.sort()
        i = 0
        for size in s:
            if i < len(g) and size >= g[i]:
                i += 1
        return i
`

export function trace({ g = [], s = [] } = {}) {
  const parse = (x) => (Array.isArray(x) ? x : String(x).split(',').filter((v) => v.trim() !== '')).map(Number)
  const kids = parse(g).sort((a, b) => a - b)
  const cookies = parse(s).sort((a, b) => a - b)
  if (!kids.length || kids.length > 8 || cookies.length > 10 || [...kids, ...cookies].some((v) => !Number.isInteger(v) || v < 1)) return only([], T('胃口 1 到 8 个，饼干最多 10 块，都是正整数。', 'Enter 1 to 8 appetites and up to 10 cookies, all positive integers.'))
  const { steps, snap } = makeRecorder([])
  let i = 0
  const used = {}
  const S = (cur, o) => snap({
    cells: cookies, marks: { ...used, ...(cur === null ? {} : { [cur]: used[cur] || 'probe' }) },
    vars: [{ name: T('胃口（排序后）', 'appetites (sorted)'), value: kids.map((v, k) => (k < i ? `${v}✓` : v)).join(' ') }, { name: 'i', value: i }], ...o,
  })
  S(null, { line: [3, 4, 5], speaker: 'K', say: T('两边都排序。格子里是饼干大小，i 指向还没吃饱的胃口最小的孩子。', 'Sort both. The cells are cookie sizes; i points at the hungriest-least child still waiting.') })
  cookies.forEach((size, k) => {
    if (i < kids.length && size >= kids[i]) {
      used[k] = 'add'
      const need = kids[i]
      i++
      S(k, { line: [7, 8], speaker: 'K', mood: 'happy', say: T(`饼干 ${size} 能喂饱胃口 ${need} 的孩子，给出去。`, `Cookie ${size} satisfies the child with appetite ${need}: hand it over.`) })
    } else {
      used[k] = 'drop'
      S(k, { line: 7, speaker: 'K', say: i < kids.length ? T(`饼干 ${size} 比最小胃口 ${kids[i]} 还小，谁也喂不饱，跳过。`, `Cookie ${size} is below the smallest waiting appetite ${kids[i]}: nobody can use it.`) : T(`孩子都吃饱了，这块 ${size} 多出来了。`, `Every child is fed; cookie ${size} is left over.`) })
    }
  })
  S(null, { line: 9, speaker: 'K', mood: 'happy', say: T(`最多喂饱的孩子数。答案 = ${i}。`, `The most children that can be content. Answer = ${i}.`) })
  return steps
}
