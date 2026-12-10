// Leetcode 1471 · 数组中的 k 个最强值
// 故事：排好序后，离中位数最远的人一定在两头。小L、小R 比谁离中位数远，远的那个被选走（入选），再往里走一步。
import { makeRecorder, win, only } from './_kit.js'

export const code = `class Solution:
    def getStrongest(self, arr: List[int], k: int) -> List[int]:
        arr.sort()
        median = arr[(len(arr) - 1) // 2]
        ans = []
        left, right = 0, len(arr) - 1
        while k > 0:
            if abs(arr[left] - median) > abs(arr[right] - median):
                ans.append(arr[left])
                left += 1
            else:
                ans.append(arr[right])
                right -= 1
            k -= 1
        return ans
`

export function trace({ arr = [], k = 1 } = {}) {
  const raw = arr.map(String)
  if (!arr.length) return only(raw, '请输入至少一个数字。')
  if (!(k >= 1 && k <= arr.length)) return only(raw, `k 要在 1 到 ${arr.length} 之间。`)
  const a = [...arr].sort((x, y) => x - y)
  const cells = a.map(String)
  const mid = (a.length - 1) >> 1
  const med = a[mid]
  const { steps, snap } = makeRecorder(raw)
  let left = 0
  let right = a.length - 1
  let rest = k
  const ans = []
  const picked = {}
  const S = (o) =>
    snap({
      cells, left: left <= right ? left : null, right: left <= right ? right : null,
      window: win(left, right), marks: { [mid]: 'ext', ...picked },
      vars: [{ name: 'median', value: med }, { name: 'k', value: rest }, { name: 'ans', value: `[${ans.join(',')}]` }],
      ...o,
    })

  snap({ cells: raw, line: 3, say: `准备：先排序。排好序后，离中位数最远的数一定在两头。` })
  snap({
    cells, marks: { [mid]: 'ext' }, line: [4, 5, 6], window: [0, a.length - 1],
    vars: [{ name: 'median', value: med }, { name: 'k', value: rest }],
    say: `排好序了。中位数是第 (n−1)//2 = ${mid} 格的 ${med}（黄色）。小L、小R 站在两头，要选出最强的 ${k} 个。`,
  })

  while (rest > 0) {
    const dl = Math.abs(a[left] - med)
    const dr = Math.abs(a[right] - med)
    if (dl > dr) {
      ans.push(a[left])
      picked[left] = 'add'
      S({
        line: [7, 8, 9, 10, 13], marks: { [mid]: 'ext', ...picked }, speaker: 'L', mood: 'happy', moodL: 'happy',
        say: `小L 的 ${a[left]} 离中位数差 ${dl}，小R 的 ${a[right]} 差 ${dr}。小L 更强，选小L，往右一步。`,
      })
      left++
    } else {
      ans.push(a[right])
      picked[right] = 'add'
      S({
        line: [7, 8, 11, 12, 13], marks: { [mid]: 'ext', ...picked }, speaker: 'R', mood: 'happy', moodR: 'happy',
        say: `小L 的 ${a[left]} 离中位数差 ${dl}，小R 的 ${a[right]} 差 ${dr}。${dl === dr ? '一样远，题目说数值大的更强，所以选右边的小R' : '小R 更强，选小R'}，往左一步。`,
      })
      right--
    }
    rest--
  }

  S({ line: 14, say: `选满 ${k} 个，答案 = [${ans.join(",")}]。` })
  return steps
}
