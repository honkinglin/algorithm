import { zerosWindow } from './longestOnes.en.js'
import { withLang } from './_lang.js'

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

function run({ nums = [] } = {}) {
  return zerosWindow(nums, 1, { mustDelete: true })
}

export const trace = withLang('en', run)
