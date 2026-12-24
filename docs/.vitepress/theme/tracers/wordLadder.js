// Leetcode 127 · 单词接龙
// 故事：每次只改一个字母，还得是字典里的词：像水波一样一层层往外找。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def ladderLength(self, beginWord: str, endWord: str, wordList: List[str]) -> int:
        words = set(wordList)
        if endWord not in words:
            return 0
        q = deque([(beginWord, 1)])
        words.discard(beginWord)
        while q:
            word, d = q.popleft()
            if word == endWord:
                return d
            for i in range(len(word)):
                for c in "abcdefghijklmnopqrstuvwxyz":
                    nxt = word[:i] + c + word[i + 1:]
                    if nxt in words:
                        words.remove(nxt)
                        q.append((nxt, d + 1))
        return 0
`

const parse = (v) => (Array.isArray(v) ? v : String(v ?? '').split(/[,;，；\s]+/).filter(Boolean))
const oneOff = (a, b) => [...a].filter((c, i) => c !== b[i]).length === 1

export function trace({ beginWord = '', endWord = '', wordList = [] } = {}) {
  const list = parse(wordList)
  const n = beginWord.length
  if (!/^[a-z]{1,5}$/.test(beginWord) || endWord.length !== n || !/^[a-z]+$/.test(endWord) || !list.length || list.length > 8 || list.some((w) => w.length !== n || !/^[a-z]+$/.test(w))) return only([], T('单词都是等长的小写字母（最长 5），字典 1 到 8 个词。', 'All words are lowercase with the same length (at most 5), and the dictionary has 1 to 8 words.'))
  const { steps, snap } = makeRecorder(list)
  const depth = new Map()
  let q = [beginWord]
  const S = (hot, o) => snap({ marks: Object.fromEntries(list.map((w, i) => [i, hot.includes(w) ? 'probe' : depth.has(w) ? 'add' : null]).filter((e) => e[1])), stack: { type: 'queue', items: [...q], label: T('队列', 'queue') }, ...o })
  if (!list.includes(endWord)) {
    S([], { line: [3, 4, 5], speaker: 'K', mood: 'surprised', say: T(`终点 "${endWord}" 不在字典里，走不到。答案 = 0。`, `The target "${endWord}" is not in the dictionary, so it is unreachable. Answer = 0.`) })
    return steps
  }
  const words = new Set(list)
  words.delete(beginWord)
  S([], { line: [3, 6, 7], speaker: 'K', say: T(`上面是字典。从 "${beginWord}" 出发，每步改一个字母，要走到 "${endWord}"。长度按单词个数算。`, `The cells are the dictionary. Start at "${beginWord}", change one letter per step, reach "${endWord}". The length counts words.`) })
  let d = 1
  while (q.length) {
    if (q.includes(endWord)) {
      S([endWord], { line: [10, 11], speaker: 'K', mood: 'happy', say: T(`这一层里有 "${endWord}"，链上一共 ${d} 个单词。答案 = ${d}。`, `This layer contains "${endWord}"; the chain has ${d} words. Answer = ${d}.`) })
      return steps
    }
    const next = []
    for (const w of q) for (const x of list) if (words.has(x) && oneOff(w, x)) { words.delete(x); next.push(x); depth.set(x, d + 1) }
    d++
    q = next
    if (next.length) S(next, { line: [12, 13, 14, 15, 16, 17], speaker: 'K', say: T(`改一个字母能到的新词：${next.join('、')}（第 ${d} 个单词）。用过的从字典划掉。`, `One letter away: ${next.join(', ')} (word number ${d}). Used words are removed from the dictionary.`) })
  }
  S([], { line: 18, speaker: 'K', mood: 'surprised', say: T('队列空了也没走到终点。答案 = 0。', 'The queue emptied without reaching the target. Answer = 0.') })
  return steps
}
