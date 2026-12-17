// Leetcode 200 · 岛屿数量
// 故事：在地图上扫描，遇到没淹过的陆地就是一座新岛，用 DFS 把整座岛淹掉，不会重复数。
import { makeRecorder, only } from './_kit.js'
import { parseGrid, floodIslands } from './_grid.js'

export const code = `class Solution:
    def numIslands(self, grid: List[List[str]]) -> int:
        rows, cols = len(grid), len(grid[0])
        def dfs(r, c):
            if r < 0 or r >= rows or c < 0 or c >= cols or grid[r][c] == '0':
                return
            grid[r][c] = '0'
            dfs(r - 1, c)
            dfs(r + 1, c)
            dfs(r, c - 1)
            dfs(r, c + 1)
        count = 0
        for r in range(rows):
            for c in range(cols):
                if grid[r][c] == '1':
                    count += 1
                    dfs(r, c)
        return count
`

export function trace({ grid = [] } = {}) {
  const p = parseGrid(grid)
  if (p.error) return only([], p.error)
  return floodIslands(p.rows, 'count', { makeRecorder })
}
