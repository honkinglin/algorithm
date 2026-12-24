// Leetcode 126 · 单词接龙 II
// 故事：先像水波一样记下每个词的所有「上一步」，再从终点倒着把所有最短路走出来。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def findLadders(self, beginWord: str, endWord: str, wordList: List[str]) -> List[List[str]]:
        words = set(wordList)
        parents = defaultdict(list)
        layer = {beginWord}
        words.discard(beginWord)
        while layer and endWord not in layer:
            nxt = set()
            for w in layer:
                for i in range(len(w)):
                    for c in "abcdefghijklmnopqrstuvwxyz":
                        v = w[:i] + c + w[i + 1:]
                        if v in words:
                            nxt.add(v)
                            parents[v].append(w)
            words -= nxt
            layer = nxt
        def build(w):
            if w == beginWord:
                return [[w]]
            return [path + [w] for p in parents[w] for path in build(p)]
        return build(endWord) if endWord in layer else []
`

const parse = (v) => (Array.isArray(v) ? v : String(v ?? '').split(/[,;，；\s]+/).filter(Boolean))
const oneOff = (a, b) => [...a].filter((c, i) => c !== b[i]).length === 1

export function trace({ beginWord = '', endWord = '', wordList = [] } = {}) {
  const list = parse(wordList)
  const n = beginWord.length
  if (!/^[a-z]{1,5}$/.test(beginWord) || beginWord === endWord || endWord.length !== n || !/^[a-z]+$/.test(endWord) || !list.length || list.length > 8 || list.some((w) => w.length !== n || !/^[a-z]+$/.test(w))) return only([], T('单词都是等长的小写字母（最长 5），字典 1 到 8 个词。', 'All words are lowercase with the same length (at most 5), and the dictionary has 1 to 8 words.'))
  const { steps, snap } = makeRecorder(list)
  const parents = {}
  const words = new Set(list)
  words.delete(beginWord)
  let layer = [beginWord]
  const table = () => ({ cols: [T('词', 'word'), T('上一步可以是', 'came from')], rows: Object.entries(parents).map(([w, p]) => ({ label: '', cells: [w, p.join(' ')], marks: {} })) })
  const S = (hot, o) => snap({ marks: Object.fromEntries(list.map((w, i) => [i, hot.includes(w) ? 'probe' : parents[w] ? 'add' : null]).filter((e) => e[1])), ...(Object.keys(parents).length ? { table: table() } : {}), ...o })
  S([], { line: [3, 4, 5], speaker: 'K', say: T(`上面是字典。要列出从 "${beginWord}" 到 "${endWord}" 的所有最短接龙。`, `The cells are the dictionary. List every shortest chain from "${beginWord}" to "${endWord}".`) })
  while (layer.length && !layer.includes(endWord)) {
    const next = []
    for (const w of layer) {
      for (const v of list) {
        if (words.has(v) && oneOff(w, v)) {
          if (!next.includes(v)) next.push(v)
          if (!(parents[v] ||= []).includes(w)) parents[v].push(w)
        }
      }
    }
    next.forEach((v) => words.delete(v))
    layer = next
    if (next.length) S(next, { line: [7, 9, 12, 13, 14, 15, 16, 17], speaker: 'K', say: T(`下一层：${next.join('、')}。同一层里的每个「上一步」都要记下。`, `Next layer: ${next.join(', ')}. Every predecessor from the previous layer is recorded.`) })
  }
  const build = (w) => (w === beginWord ? [[w]] : (parents[w] || []).flatMap((p) => build(p).map((path) => [...path, w])))
  const out = layer.includes(endWord) ? build(endWord) : []
  const shown = JSON.stringify(out)
  S(out.length ? [endWord] : [], { line: [18, 19, 20, 21, 22], speaker: 'K', mood: out.length ? 'happy' : 'surprised', say: out.length ? T(`从终点沿着「上一步」倒着走回起点，一共 ${out.length} 条最短路。答案 = ${shown}。`, `Walk the predecessors back from the end: ${out.length} shortest chain${out.length === 1 ? '' : 's'}. Answer = ${shown}.`) : T('走不到终点。答案 = []。', 'The end is unreachable. Answer = [].') })
  return steps
}
