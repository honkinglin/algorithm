// (English narration)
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
  if (!asteroids.length) return only(cells, 'Please enter at least one number: positive flies right, negative flies left.')
  if (asteroids.length > 8) return only(cells, 'At most 8 asteroids.')
  if (asteroids.some((v) => v === 0 || Math.abs(v) > 20)) return only(cells, 'Each number must not be 0, with absolute value at most 20.')
  const { steps, snap } = makeRecorder(cells)
  const st = []
  const S = (i, o) => snap({ pointers: K(i), vars: [{ name: 'stack', value: show(st) }], ...o })
  S(null, { marks: {}, stack: { items: [], marks: {} }, line: 3, speaker: 'K', say: 'Positive flies right, negative flies left, the absolute value is the size. The stack holds the “asteroids still flying”. A crash happens only when the top flies right and the newcomer flies left.' })
  for (let i = 0; i < asteroids.length; i++) {
    const a = asteroids[i]
    let alive = true
    let hit = false
    while (st.length && a < 0 && st[st.length - 1] > 0) {
      hit = true
      const top = st[st.length - 1]
      if (-a > top) {
        S(i, { marks: { [i]: 'probe' }, stack: { items: [...st], marks: { [st.length - 1]: 'drop' } }, line: [4, 5, 6, 7, 8], speaker: 'K', mood: 'surprised', say: `${a} flies left and the top ${top} flies right: crash! ${-a} > ${top}, so the top is destroyed; ${a} keeps going and checks the next top.` })
        st.pop()
      } else if (-a === top) {
        S(i, { marks: { [i]: 'conflict' }, stack: { items: [...st], marks: { [st.length - 1]: 'conflict' } }, line: [4, 5, 6, 9, 10, 11, 12], speaker: 'K', mood: 'surprised', say: `${a} hits the top ${top}; equal sizes, both explode and vanish.` })
        st.pop()
        alive = false
        break
      } else {
        S(i, { marks: { [i]: 'conflict' }, stack: { items: [...st], marks: { [st.length - 1]: 'add' } }, line: [4, 5, 6, 13, 14, 15], speaker: 'K', say: `${a} hits the top ${top}; ${top} is bigger, so ${a} is destroyed and ${top} flies on.` })
        alive = false
        break
      }
    }
    if (alive) {
      st.push(a)
      S(i, { marks: { [i]: 'probe' }, stack: { items: [...st], marks: { [st.length - 1]: 'add' } }, line: hit ? [16, 17] : [4, 5, 6, 16, 17], speaker: 'K', mood: hit ? 'happy' : 'calm', say: hit ? `${a} destroyed everything in its way and survived: push it.` : a > 0 ? `${a} flies right and cannot hit any asteroid already in the stack (they are all behind it): push it.` : `${a} flies left, and the top (if any) also flies left, so they never meet: push it.` })
    }
  }
  S(null, { marks: {}, stack: { items: [...st], marks: {} }, line: 18, speaker: 'K', mood: 'happy', say: `All have flown; those left in the stack are the survivors, left to right. Answer = [${st.join(',')}].` })
  return steps
}
