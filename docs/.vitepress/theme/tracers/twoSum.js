// Leetcode 1 · 两数之和
// 故事：每个人进门先问小本子「我的另一半来过没有」，没来就把自己登记上。
import { makeRecorder, only, arr } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def twoSum(self, nums: List[int], target: int) -> List[int]:
        seen = {}
        for i, x in enumerate(nums):
            need = target - x
            if need in seen:
                return [seen[need], i]
            seen[x] = i
        return []
`

export function trace({ nums = [], target = 0 } = {}) {
  const cells = nums.map(String)
  if (nums.length < 2) return only(cells, T('请输入至少两个数字。', 'Enter at least two numbers.'))
  const { steps, snap } = makeRecorder(cells)
  const seen = new Map()
  const vars = (extra = []) => [
    { name: 'target', value: target },
    ...extra,
    { name: T('seen（值→下标）', 'seen (value→index)'), kind: 'map', value: Object.fromEntries(seen) },
  ]
  snap({ vars: vars(), line: 3, say: T(`要找两个数，和是 ${target}。准备一个空的小本子 seen：记「来过的数 → 它的下标」。`, `We want two numbers that add up to ${target}. Start with an empty notebook seen: number seen → its index.`) })
  for (let i = 0; i < nums.length; i++) {
    const x = nums[i]
    const need = target - x
    if (seen.has(need)) {
      const j = seen.get(need)
      snap({ marks: { [j]: 'add', [i]: 'add' }, right: i, moodR: 'happy', vars: vars([{ name: 'need', value: need }]), line: [5, 6, 7], speaker: 'R', mood: 'happy', say: T(`我是 ${x}，需要 ${need}。小本子里有！它在下标 ${j}。答案 = [${j},${i}]。`, `I am ${x} and need ${need}. The notebook has it, at index ${j}. Answer = [${j},${i}].`) })
      return steps
    }
    seen.set(x, i)
    snap({ marks: { [i]: 'probe' }, right: i, vars: vars([{ name: 'need', value: need }]), line: [4, 5, 6, 8], speaker: 'R', say: T(`我是 ${x}，需要 ${need}。小本子里没有，先把自己记上：${x} → ${i}。`, `I am ${x} and need ${need}. Not in the notebook, so I write myself down: ${x} → ${i}.`) })
  }
  snap({ vars: vars(), line: 9, say: T(`走完了，没有任何两个数凑得出 ${target}（力扣保证一定有解，这里是自定义输入）。答案 = ${arr([])}。`, `Done, no two numbers add up to ${target} (LeetCode guarantees a solution; this is a custom input). Answer = ${arr([])}.`) })
  return steps
}
