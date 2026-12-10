// Leetcode 15 · 三数之和（引擎见 _ksum.js）
import { kSum } from './_ksum.js'

export const code = `class Solution:
    def threeSum(self, nums: List[int]) -> List[List[int]]:
        nums.sort()
        ans = []
        n = len(nums)
        for i in range(n - 2):
            if i > 0 and nums[i] == nums[i - 1]:
                continue
            j, k = i + 1, n - 1
            while j < k:
                s = nums[i] + nums[j] + nums[k]
                if s < 0:
                    j += 1
                elif s > 0:
                    k -= 1
                else:
                    ans.append([nums[i], nums[j], nums[k]])
                    j += 1
                    while j < k and nums[j] == nums[j - 1]:
                        j += 1
                    k -= 1
                    while j < k and nums[k] == nums[k + 1]:
                        k -= 1
        return ans
`

const LN = {
  sort: [3], start: [4, 5], dupA: [7, 8], while: [10, 11],
  lt: [12, 13], gt: [14, 15], found: [16, 17, 18, 19, 20, 21, 22, 23], ret: [24],
}

export function trace({ nums = [] } = {}) {
  return kSum(nums, 0, 1, LN)
}
