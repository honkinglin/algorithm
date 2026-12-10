// Leetcode 18 · 四数之和（引擎见 _ksum.js）
import { kSum } from './_ksum.js'

export const code = `class Solution:
    def fourSum(self, nums: List[int], target: int) -> List[List[int]]:
        nums.sort()
        n = len(nums)
        ans = []
        for a in range(n - 3):
            if a > 0 and nums[a] == nums[a - 1]:
                continue
            for b in range(a + 1, n - 2):
                if b > a + 1 and nums[b] == nums[b - 1]:
                    continue
                left, right = b + 1, n - 1
                while left < right:
                    s = nums[a] + nums[b] + nums[left] + nums[right]
                    if s < target:
                        left += 1
                    elif s > target:
                        right -= 1
                    else:
                        ans.append([nums[a], nums[b], nums[left], nums[right]])
                        left += 1
                        while left < right and nums[left] == nums[left - 1]:
                            left += 1
                        right -= 1
                        while left < right and nums[right] == nums[right + 1]:
                            right -= 1
        return ans
`

const LN = {
  sort: [3], start: [4, 5], dupA: [7, 8], dupB: [10, 11], while: [13, 14],
  lt: [15, 16], gt: [17, 18], found: [19, 20, 21, 22, 23, 24, 25, 26], ret: [27],
}

export function trace({ nums = [], target = 0 } = {}) {
  return kSum(nums, target, 2, LN)
}
