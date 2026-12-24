// Leetcode 2071 · 你可以安排的最多任务数目
// 故事：猜能完成 k 个任务：挑最容易的 k 个任务配最强的 k 个工人，看能不能配齐。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def maxTaskAssign(self, tasks: List[int], workers: List[int], pills: int, strength: int) -> int:
        tasks.sort()
        workers.sort()
        def ok(k):
            q, p, i = deque(), pills, 0
            for w in workers[len(workers) - k:]:
                while i < k and tasks[i] <= w + strength:
                    q.append(tasks[i])
                    i += 1
                if not q:
                    return False
                if q[0] <= w:
                    q.popleft()
                elif p:
                    p -= 1
                    q.pop()
                else:
                    return False
            return True
        lo, hi = 0, min(len(tasks), len(workers))
        while lo < hi:
            mid = (lo + hi + 1) // 2
            if ok(mid):
                lo = mid
            else:
                hi = mid - 1
        return lo
`

export function trace({ tasks = [], workers = [], pills = 0, strength = 0 } = {}) {
  if (!tasks.length || !workers.length || tasks.length > 6 || workers.length > 6 || pills < 0 || strength < 0) return only([], T('tasks 和 workers 各 1 到 6 个数，pills 和 strength 不能是负数。', 'tasks and workers have 1 to 6 numbers each; pills and strength are not negative.'))
  const t = [...tasks].sort((a, b) => a - b)
  const w = [...workers].sort((a, b) => a - b)
  const { steps, snap } = makeRecorder(w)
  let lo = 0
  let hi = Math.min(t.length, w.length)
  const q = []
  let p = pills
  let k = null
  const S = (at, o) => snap({ right: at, stack: { type: 'queue', items: [...q], label: T('可做任务', 'doable') }, vars: [{ name: 'tasks', value: JSON.stringify(t) }, { name: 'lo, hi', value: `${lo}, ${hi}` }, { name: 'pills', value: p }], ...o })
  S(null, { line: [3, 4, 20], speaker: 'K', say: T(`上面是从弱到强的工人。二分「能完成几个任务」。药丸 ${pills} 颗，每颗加 ${strength} 力量。`, `Workers are shown weakest first. Binary search on how many tasks can be done. ${pills} pill${pills === 1 ? '' : 's'}, each adding ${strength}.`) })
  while (lo < hi) {
    k = (lo + hi + 1) >> 1
    q.length = 0
    p = pills
    let i = 0
    let good = true
    S(null, { line: [21, 22, 23], speaker: 'K', say: T(`试 k = ${k}：最容易的 ${k} 个任务，配最强的 ${k} 个工人。`, `Try k = ${k}: the ${k} easiest tasks with the ${k} strongest workers.`) })
    for (let x = w.length - k; x < w.length; x++) {
      while (i < k && t[i] <= w[x] + strength) q.push(t[i++])
      if (!q.length) {
        good = false
        S(x, { marks: { [x]: 'conflict' }, line: [11, 12], speaker: 'K', mood: 'surprised', say: T(`力量 ${w[x]} 的工人吃药也做不了任何任务。`, `The worker with strength ${w[x]} cannot do anything, even with a pill.`) })
        break
      }
      if (q[0] <= w[x]) {
        const task = q.shift()
        S(x, { marks: { [x]: 'add' }, line: [8, 13, 14], speaker: 'K', say: T(`工人 ${w[x]} 不吃药就能做最容易的任务 ${task}。`, `Worker ${w[x]} does the easiest task ${task} without a pill.`) })
      } else if (p) {
        p--
        const task = q.pop()
        S(x, { marks: { [x]: 'warn' }, line: [15, 16, 17], speaker: 'K', say: T(`工人 ${w[x]} 要吃药，就让他做够得着的最难任务 ${task}。`, `Worker ${w[x]} needs a pill, so give the hardest reachable task, ${task}.`) })
      } else {
        good = false
        S(x, { marks: { [x]: 'conflict' }, line: [18, 19], speaker: 'K', mood: 'surprised', say: T(`药丸用完了，工人 ${w[x]} 做不动。`, `No pills left and worker ${w[x]} is too weak.`) })
        break
      }
    }
    if (good) lo = k
    else hi = k - 1
    q.length = 0
    S(null, { line: good ? [24, 25] : [26, 27], speaker: 'K', mood: good ? 'happy' : 'calm', say: good ? T(`k = ${k} 可行，lo = ${lo}。`, `k = ${k} works, so lo = ${lo}.`) : T(`k = ${k} 不行，hi = ${hi}。`, `k = ${k} fails, so hi = ${hi}.`) })
  }
  S(null, { line: 28, speaker: 'K', mood: 'happy', say: T(`lo 和 hi 相遇。答案 = ${lo}。`, `lo and hi meet. Answer = ${lo}.`) })
  return steps
}
