// Leetcode 862 · 和至少为 K 的最短子数组
// 故事：记录每个位置的累计里程；往回找「比现在少至少 K」的起点，没用的起点早早扔掉。
import { makeRecorder, only, win } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def shortestSubarray(self, nums: List[int], k: int) -> int:
        pre = [0]
        for x in nums:
            pre.append(pre[-1] + x)
        q = deque()
        best = inf
        for i, p in enumerate(pre):
            while q and p - pre[q[0]] >= k:
                best = min(best, i - q.popleft())
            while q and pre[q[-1]] >= p:
                q.pop()
            q.append(i)
        return best if best < inf else -1
`

export function trace({ nums = [], k = 1 } = {}) {
  if (!nums.length || nums.length > 10 || k < 1) return only(nums, T('nums 有 1 到 10 个整数，k 至少是 1。', 'nums holds 1 to 10 integers and k is at least 1.'))
  const pre = [0]
  nums.forEach((x) => pre.push(pre[pre.length - 1] + x))
  const { steps, snap } = makeRecorder(pre)
  const q = []
  let best = Infinity
  const S = (i, o) => snap({ right: i, stack: { type: 'queue', items: q.map((j) => `${j}:${pre[j]}`), label: T('起点', 'starts') }, vars: [{ name: 'best', value: best === Infinity ? '∞' : best }], ...o })
  S(null, { line: [3, 4, 5], speaker: 'K', say: T(`上面是前缀和。子数组的和 = 两个前缀和之差，要找差 ≥ ${k} 且距离最短的一对。`, `These are prefix sums. A subarray sum is the difference of two of them; find the closest pair differing by at least ${k}.`) })
  pre.forEach((p, i) => {
    while (q.length && p - pre[q[0]] >= k) {
      const j = q.shift()
      best = Math.min(best, i - j)
      S(i, { left: j, window: win(j, i - 1), line: [9, 10], speaker: 'K', mood: 'happy', say: T(`${p} - ${pre[j]} ≥ ${k}：长度 ${i - j} 的子数组达标。起点 ${j} 用过即扔。`, `${p} - ${pre[j]} ≥ ${k}: a subarray of length ${i - j} qualifies. Start ${j} is used up.`) })
    }
    let dropped = 0
    while (q.length && pre[q[q.length - 1]] >= p) { q.pop(); dropped++ }
    q.push(i)
    S(i, { line: dropped ? [11, 12, 13] : [13], speaker: 'K', say: dropped ? T(`前缀和 ${p} 不比队尾大：扔掉 ${dropped} 个又大又靠左的起点，再把 ${i} 排进去。`, `Prefix ${p} is no larger than the tail: drop ${dropped} start${dropped === 1 ? '' : 's'} that are both bigger and further left, then add ${i}.`) : T(`把起点 ${i}（前缀和 ${p}）排到队尾。`, `Add start ${i} (prefix ${p}) to the back.`) })
  })
  const out = best === Infinity ? -1 : best
  S(null, { line: 14, speaker: 'K', mood: 'happy', say: T(`扫描完了。答案 = ${out}。`, `The scan is done. Answer = ${out}.`) })
  return steps
}
