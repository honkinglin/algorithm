// Leetcode 204 · 计数质数
// 故事：点名：每找到一个质数，就把它的倍数全部划掉，剩下没被划掉的都是质数。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def countPrimes(self, n: int) -> int:
        if n < 3:
            return 0
        is_prime = [True] * n
        is_prime[0] = is_prime[1] = False
        for i in range(2, int(n ** 0.5) + 1):
            if is_prime[i]:
                for j in range(i * i, n, i):
                    is_prime[j] = False
        return sum(is_prime)
`

export function trace({ n = 0 } = {}) {
  if (!Number.isInteger(n) || n < 0 || n > 30) return only([], T('n 取 0 到 30。', 'n is from 0 to 30.'))
  const { steps, snap } = makeRecorder(Array.from({ length: n }, (_, i) => i))
  const marks = {}
  const S = (o) => snap({ ...o, marks: { ...marks, ...o.marks } })
  if (n < 3) {
    S({ line: [3, 4], speaker: 'K', mood: 'happy', say: T(`小于 ${n} 的质数一个也没有。答案 = 0。`, `There is no prime below ${n}. Answer = 0.`) })
    return steps
  }
  marks[0] = marks[1] = 'drop'
  S({ line: [5, 6], speaker: 'K', say: T('先假设都是质数，再划掉 0 和 1。', 'Assume every number is prime, then cross out 0 and 1.') })
  for (let i = 2; i * i <= n; i++) {
    if (marks[i]) {
      S({ marks: { [i]: 'drop' }, line: [7, 8], speaker: 'K', say: T(`${i} 早就被划掉了，它的倍数也一定划过了。`, `${i} is already crossed out, so its multiples are too.`) })
      continue
    }
    const hit = []
    for (let j = i * i; j < n; j += i) { if (!marks[j]) hit.push(j); marks[j] = 'drop' }
    marks[i] = 'add'
    S({ marks: Object.fromEntries(hit.map((j) => [j, 'conflict'])), line: [9, 10], speaker: 'K', say: hit.length ? T(`${i} 是质数：从 ${i * i} 开始划掉它的倍数 ${hit.join('、')}。`, `${i} is prime: cross out its multiples from ${i * i}: ${hit.join(', ')}.`) : T(`${i} 是质数，但没有新的倍数要划。`, `${i} is prime, with no new multiple to cross out.`) })
  }
  let count = 0
  for (let i = 2; i < n; i++) if (marks[i] !== 'drop') { marks[i] = 'add'; count++ }
  S({ line: 11, speaker: 'K', mood: 'happy', say: T(`绿色的就是质数。答案 = ${count}。`, `The green ones are the primes. Answer = ${count}.`) })
  return steps
}
