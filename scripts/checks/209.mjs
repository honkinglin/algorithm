// 检查文件示例：每道题一个，供 scripts/verify-explainer.mjs 使用
import { rnd, ints, ranges, sum } from './_gen.mjs'

export default {
  page: 'docs/zh/sliding-window/209.md', // 题解页面
  tracer: 'minSubArrayLen',              // docs/.vitepress/theme/tracers/<tracer>.js
  fn: 'minSubArrayLen',                  // Python 方法名 / JS 函数名
  args: ['target', 'nums'],              // 参数顺序，和力扣函数签名一致
  // 随机生成一组小输入（字段名和 tracer、args 一致）
  gen: () => ({ target: 1 + rnd(20), nums: ints(1 + rnd(10), 1, 6) }),
  // 暴力解：越简单越好，只求正确
  brute: ({ target, nums }) => {
    const ok = ranges(nums.length).filter(([i, j]) => sum(nums.slice(i, j + 1)) >= target).map(([i, j]) => j - i + 1)
    return ok.length ? Math.min(...ok) : 0
  },
}
