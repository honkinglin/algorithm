// Leetcode 212 · 单词搜索 II
// 故事：把所有单词编成一棵前缀树，在棋盘上只走树里有的路。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def findWords(self, board: List[List[str]], words: List[str]) -> List[str]:
        trie = {}
        for w in words:
            node = trie
            for c in w:
                node = node.setdefault(c, {})
            node['$'] = w
        found = []
        def dfs(r, c, node):
            ch = board[r][c]
            if ch not in node:
                return
            node = node[ch]
            if '$' in node:
                found.append(node.pop('$'))
            board[r][c] = '#'
            for x, y in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
                if 0 <= x < len(board) and 0 <= y < len(board[0]):
                    dfs(x, y, node)
            board[r][c] = ch
        for i in range(len(board)):
            for j in range(len(board[0])):
                dfs(i, j, trie)
        return found
`

const rowsOf = (v) => (Array.isArray(v) ? v.map((r) => [...r]) : String(v ?? '').split(/[;；,，\s]+/).filter(Boolean).map((r) => [...r]))
const list = (v) => (Array.isArray(v) ? v : String(v ?? '').split(/[,;，；\s]+/).filter(Boolean))

export function trace({ board = [], words = [] } = {}) {
  const B = rowsOf(board)
  const W = list(words)
  if (!B.length || B.length > 4 || B[0].length > 4 || B.some((r) => r.length !== B[0].length || r.some((c) => !/[a-z]/.test(c))) || !W.length || W.length > 5 || W.some((w) => !/^[a-z]{1,6}$/.test(w)) || new Set(W).size !== W.length) return only([], T('board 写成 oaan,etae（最多 4×4 小写字母），words 是最多 5 个不同的小写单词（最长 6）。', 'Write board like oaan,etae (at most 4 by 4 lowercase letters) and up to 5 distinct lowercase words (at most 6 letters).'))
  const { steps, snap } = makeRecorder([])
  const trie = {}
  for (const w of W) {
    let node = trie
    for (const c of w) node = node[c] ||= {}
    node.$ = w
  }
  const found = []
  const path = []
  const S = (o) => snap({ cells: [], table: { cols: B[0].map((_, j) => j), rows: B.map((r, i) => ({ label: String(i), cells: r.map(String), marks: Object.fromEntries(path.filter(([a]) => a === i).map(([, b]) => [b, 'probe'])) })) }, vars: [{ name: 'words', value: W.join(' ') }, { name: 'found', value: found.join(' ') || '-' }], ...o })
  S({ line: [3, 4, 5, 6, 7, 8], speaker: 'K', say: T('先把单词插进前缀树。之后从每个格子出发，只要下一个字母不在树里就立刻掉头。', 'Insert the words into a trie. Then start from every cell and turn back as soon as the next letter is not in the trie.') })
  let starts = 0
  const dfs = (r, c, node) => {
    const ch = B[r][c]
    if (ch === '#' || !node[ch]) return
    const next = node[ch]
    path.push([r, c])
    if (path.length === 1 && starts++ < 8) S({ line: [11, 12, 14], speaker: 'K', say: T(`从 (${r},${c}) 的 ${ch} 开始：树里有以它开头的单词。`, `Start at ${ch} in (${r},${c}): some word begins with it.`) })
    if (next.$) {
      found.push(next.$)
      const w = next.$
      delete next.$
      S({ line: [15, 16], speaker: 'K', mood: 'happy', say: T(`高亮的路径拼出了 "${w}"，记下并从树里摘掉。`, `The highlighted path spells "${w}"; record it and remove it from the trie.`) })
    }
    const keep = ch
    B[r][c] = '#'
    for (const [x, y] of [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]]) {
      if (x >= 0 && x < B.length && y >= 0 && y < B[0].length) dfs(x, y, next)
    }
    B[r][c] = keep
    path.pop()
  }
  for (let i = 0; i < B.length; i++) for (let j = 0; j < B[0].length; j++) dfs(i, j, trie)
  const out = JSON.stringify(found)
  S({ line: 25, speaker: 'K', mood: 'happy', say: T(`所有起点都试过了。答案 = ${out}。`, `Every start has been tried. Answer = ${out}.`) })
  return steps
}
