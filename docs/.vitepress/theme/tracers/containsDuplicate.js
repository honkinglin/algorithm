// Leetcode 217 · 存在重复元素
// 故事：门口查票：见过的号码记在本子上，再出现就是重号。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def containsDuplicate(self, nums: List[int]) -> bool:
        seen = set()
        for x in nums:
            if x in seen:
                return True
            seen.add(x)
        return False
`

export function trace({ nums = [] } = {}) {
  const cells = [...nums]
  if (!cells.length || cells.length > 12) return only([], T('请输入 1 到 12 个整数。', 'Enter 1 to 12 integers.'))
  const { steps, snap } = makeRecorder(cells)
  const seen = []
  const S = (marks, o) => snap({ cells, marks, vars: [{ name: 'seen', value: [...seen], kind: 'set' }], ...o })
  S({}, { line: 3, speaker: 'K', say: T('准备一个空本子。', 'Start with an empty notebook.') })
  for (let i = 0; i < cells.length; i++) {
    const x = cells[i]
    if (seen.includes(x)) {
      S({ [cells.indexOf(x)]: 'conflict', [i]: 'conflict' }, { line: [5, 6], speaker: 'K', mood: 'surprised', say: T(`${x} 已经在本子上了。答案 = true。`, `${x} is already written down. Answer = true.`) })
      return steps
    }
    seen.push(x)
    S({ [i]: 'add' }, { line: [5, 7], speaker: 'K', say: T(`${x} 没见过，记下来。`, `${x} is new, so write it down.`) })
  }
  S({}, { line: 8, speaker: 'K', mood: 'happy', say: T('全部查完，没有重号。答案 = false。', 'All checked with no repeats. Answer = false.') })
  return steps
}
