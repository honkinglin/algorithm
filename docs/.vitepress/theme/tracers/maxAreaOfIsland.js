// Leetcode 695 · 岛屿的最大面积
// 故事：和数岛屿一样淹岛，只是淹的时候顺便数一数这座岛有几块陆地。
import { makeRecorder, only } from './_kit.js'
import { parseGrid, floodIslands } from './_grid.js'

export const code = `class Solution:
    def maxAreaOfIsland(self, grid: List[List[int]]) -> int:
        rows, cols = len(grid), len(grid[0])
        def dfs(r, c):
            if r < 0 or r >= rows or c < 0 or c >= cols or grid[r][c] == 0:
                return 0
            grid[r][c] = 0
            area = 1
            area += dfs(r + 1, c)
            area += dfs(r - 1, c)
            area += dfs(r, c + 1)
            area += dfs(r, c - 1)
            return area
        maxArea = 0
        for r in range(rows):
            for c in range(cols):
                if grid[r][c] == 1:
                    maxArea = max(maxArea, dfs(r, c))
        return maxArea
`

export function trace({ grid = [] } = {}) {
  const p = parseGrid(grid)
  if (p.error) return only([], p.error)
  return floodIslands(p.rows, 'area', { makeRecorder })
}
