// Leetcode 1493 · 删掉一个元素以后全为 1 的最长子数组
// 和 1004 共用引擎：相当于 k = 1，但长度要减掉被扔掉的那颗。
import { zerosWindow } from './longestOnes.js'

export const code = `class Solution:
    def longestSubarray(self, nums: List[int]) -> int:
        left = zeros = ans = 0
        for right, x in enumerate(nums):
            if x == 0:
                zeros += 1
            while zeros > 1:
                if nums[left] == 0:
                    zeros -= 1
                left += 1
            ans = max(ans, right - left)
        return ans
`

export function trace({ nums = [] } = {}) {
  return zerosWindow(nums, 1, { mustDelete: true })
}
