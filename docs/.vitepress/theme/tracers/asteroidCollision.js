// Leetcode 735 · 小行星碰撞
// 故事：栈里是「向右飞的行星」。新来一颗向左飞的，要和栈顶一个个碰，直到有一方消失。
import { makeRecorder, only } from './_kit.js'
import { K, show } from './_stack.js'

export const code = `class Solution:
    def asteroidCollision(self, asteroids: List[int]) -> List[int]:
        stack = []
        for asteroid in asteroids:
            alive = True
            while stack and asteroid < 0 < stack[-1]:
                if abs(asteroid) > stack[-1]:
                    stack.pop()
                elif abs(asteroid) == stack[-1]:
                    stack.pop()
                    alive = False
                    break
                else:
                    alive = False
                    break
            if alive:
                stack.append(asteroid)
        return stack
`

export function trace({ asteroids = [] } = {}) {
  const cells = asteroids.map(String)
  if (!asteroids.length) return only(cells, '请输入至少一个数字，正数向右飞，负数向左飞。')
  if (asteroids.length > 8) return only(cells, '最多 8 颗行星。')
  if (asteroids.some((v) => v === 0 || Math.abs(v) > 20)) return only(cells, '每个数不能是 0，绝对值最大 20。')
  const { steps, snap } = makeRecorder(cells)
  const st = []
  const S = (i, o) => snap({ pointers: K(i), vars: [{ name: 'stack', value: show(st) }], ...o })
  S(null, { marks: {}, stack: { items: [], marks: {} }, line: 3, speaker: 'K', say: '正数向右飞，负数向左飞，绝对值是大小。栈里放着「还在飞的行星」。只有「栈顶向右、新来的向左」才会撞上。' })
  for (let i = 0; i < asteroids.length; i++) {
    const a = asteroids[i]
    let alive = true
    let hit = false
    while (st.length && a < 0 && st[st.length - 1] > 0) {
      hit = true
      const top = st[st.length - 1]
      if (-a > top) {
        S(i, { marks: { [i]: 'probe' }, stack: { items: [...st], marks: { [st.length - 1]: 'drop' } }, line: [4, 5, 6, 7, 8], speaker: 'K', mood: 'surprised', say: `${a} 向左，栈顶 ${top} 向右，撞上了！${-a} > ${top}，栈顶被撞毁，${a} 继续往左，看下一个栈顶。` })
        st.pop()
      } else if (-a === top) {
        S(i, { marks: { [i]: 'conflict' }, stack: { items: [...st], marks: { [st.length - 1]: 'conflict' } }, line: [4, 5, 6, 9, 10, 11, 12], speaker: 'K', mood: 'surprised', say: `${a} 撞上栈顶 ${top}，一样大，同归于尽，两颗都消失。` })
        st.pop()
        alive = false
        break
      } else {
        S(i, { marks: { [i]: 'conflict' }, stack: { items: [...st], marks: { [st.length - 1]: 'add' } }, line: [4, 5, 6, 13, 14, 15], speaker: 'K', say: `${a} 撞上栈顶 ${top}，${top} 更大，${a} 被撞毁，栈里的 ${top} 继续飞。` })
        alive = false
        break
      }
    }
    if (alive) {
      st.push(a)
      S(i, { marks: { [i]: 'probe' }, stack: { items: [...st], marks: { [st.length - 1]: 'add' } }, line: hit ? [16, 17] : [4, 5, 6, 16, 17], speaker: 'K', mood: hit ? 'happy' : 'calm', say: hit ? `${a} 把挡路的都撞毁了，自己活了下来，放到栈顶。` : a > 0 ? `${a} 向右飞，不会撞上任何已经在栈里的行星（它们都在它后面），直接放到栈顶。` : `${a} 向左飞，可是栈顶（如果有）也向左，永远撞不上，直接放到栈顶。` })
    }
  }
  S(null, { marks: {}, stack: { items: [...st], marks: {} }, line: 18, speaker: 'K', mood: 'happy', say: `全部飞完，栈里剩下的就是活下来的行星，从左到右。答案 = [${st.join(',')}]。` })
  return steps
}
