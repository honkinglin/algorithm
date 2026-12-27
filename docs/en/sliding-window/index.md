# What is a Sliding Window?

A sliding window is an algorithmic technique for efficiently processing sub-interval problems by moving a continuous interval over an array or string and adding or removing boundary elements.

Sliding windows can be divided into the following three common types, based on whether the window is fixed or variable and the sliding rules:

## 1. Fixed-size Sliding Window
**Characteristics:**
- The window size `k` is fixed.
- The window moves outward by one step at a time.

**Applicable Scenarios:**
- Finding the maximum/minimum, average, sum, etc., of a subarray of length `k`.

**Example: Browsing a social media feed where the screen can only show 3 posts at a time**

When you scroll through a feed on your phone:
- The screen can display 3 posts at once.
- Every time you swipe up one slot, you see the next set of 3 continuous posts.
- You are looking for: which contiguous set of 3 posts has the most likes?

**Corresponding Problem:**
- [Leetcode 643 – Maximum Average Subarray I](https://leetcode.com/problems/maximum-average-subarray-i/)

Just as the window always views exactly 3 posts at a time—sliding one out and sliding one in—the window size remains constant.

**Problems with illustrated explainers (comics and step-by-step animations):** [643. Maximum Average Subarray I](./643.md), [1343. Number of Sub-arrays of Size K and Average Greater than or Equal to Threshold](./1343.md), [1423. Maximum Points You Can Obtain from Cards](./1423.md), [567. Permutation in String](./567.md), [1456. Maximum Number of Vowels in a Substring of Given Length](./1456.md), [2090. K Radius Subarray Averages](./2090.md), [2379. Minimum Recolors to Get K Consecutive Black Blocks](./2379.md), [2841. Maximum Sum of Almost Unique Subarray](./2841.md), [239. Sliding Window Maximum](./239.md) (monotonic queue), [438. Find All Anagrams in a String](./438.md), [424. Longest Repeating Character Replacement](./424.md). Start with [643](./643.md).

## 2. Variable-size Sliding Window

**Characteristics:**
- The window size is not fixed; it expands or shrinks dynamically based on conditions.
- Often used to find the longest / shortest subarray meeting a condition, or to count the subarrays that meet it.

**Example: two little people threading a bracelet**

All problems of this kind are told with the same story: the string or array is a row of beads, and the window is a bracelet.

<ComicStrip>
  <ComicPanel
    title="R picks up ahead, L minds the tail"
    :cells="['a','b','c','a','b','c','b','b']"
    :window="[1, 3]"
    :marks="{ 0: 'drop' }"
    :pointers="[{ name: 'L', index: 1 }, { name: 'R', index: 3, mood: 'happy' }]"
    :lines="[
      { who: 'R', text: 'I pick up beads ahead, the bracelet grows.', mood: 'happy' },
      { who: 'L', text: 'When it breaks the rule, I take beads off the tail and it shrinks.' },
    ]"
    caption="Both only move forward → each bead is threaded at most once and removed at most once, O(n)"
  />
</ComicStrip>

| Story | Code |
| --- | --- |
| R picks up one bead ahead | `right += 1` |
| L takes one off the tail | `left += 1` |
| The bracelet | the window `[left, right]` |
| The bracelet's rule | differs per problem: no repeats, total within budget, all three colors present ... |

Start with [3. Longest Substring Without Repeating Characters](./3.md), which has a full four-panel comic and a step-by-step animation.

**Three kinds, by what is asked:**

| Asked for | When L removes | Where to update the answer | Problems |
| --- | --- | --- | --- |
| **Longest** | while the bracelet is **invalid** | after the `while` | [3](./3.md), [3090](./3090.md), [1004](./1004.md), [1493](./1493.md), [2730](./2730.md), [1208](./1208.md), [1658](./1658.md) |
| **Shortest** | while the bracelet is **valid** | inside the `while` (before removing) | [209](./209.md), [1234](./1234.md), [76](./76.md) |
| **Count** (shorter is more valid) | while invalid | after the `while`, `ans += right - left + 1` | [713](./713.md) |
| **Count** (longer is more valid) | while valid | inside the `while`, `ans += n - right` | [1358](./1358.md) |

**Template for the longest:**

```python
left = 0
for right in range(len(nums)):
    thread nums[right] onto the bracelet
    while the bracelet is invalid:
        take nums[left] off
        left += 1
    ans = max(ans, right - left + 1)
```

**Template for the shortest:**

```python
left = 0
for right in range(len(nums)):
    thread nums[right] onto the bracelet
    while the bracelet is valid:
        ans = min(ans, right - left + 1)
        take nums[left] off
        left += 1
```

::: warning When does a variable window work?
It needs **monotonicity**: a longer bracelet only gets more invalid (or more valid), and a shorter one the opposite. For example, with all positive numbers, adding makes it heavier and removing makes it lighter. With negative numbers, sum problems usually need prefix sums + a hash map instead.
:::

## 3. Two-end or Deque-based Sliding Window
**Characteristics:**
- Uses a **Double-ended Queue (deque)** to maintain information such as the maximum or minimum value within the window.
- Maintains a specific "monotonicity" (e.g., strictly decreasing) of the elements within the window.

**Applicable Scenarios:**
- Finding the maximum/minimum value of each window in O(n) time.
- More advanced, uses a queue instead of a regular array to process window values.

**Brief Concept:**
- Use a queue to store "candidates that could potentially be the maximum value" in the window.
- Every time the window slides, pop elements that can no longer possibly be the maximum value, keeping the queue decreasing.

**Example: Stock Market Sliding Analysis—Finding the highest stock price within every 3-day window**

You are a stock market analyst who needs to tell clients every day: "What was the highest stock price in the past 3 days?"

- You maintain a "candidate list" (queue) that only keeps prices which could potentially be the maximum.
- Every time the stock price changes (sliding the window), you kick out old prices and introduce the new one.
- The queue always remains sorted from largest to smallest, making the head of the queue the maximum value of the current window.

**Corresponding Problem:**  
- [Leetcode 239 – Sliding Window Maximum](https://leetcode.com/problems/sliding-window-maximum/description/)

This is similar to updating the "highest stock price in the last 3 days" daily, only keeping the records that could potentially become the maximum value.
