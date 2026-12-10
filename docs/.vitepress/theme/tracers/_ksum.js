// 三数之和 / 四数之和共用的动画引擎。
// 故事：先排好队。固定 1 位（四数之和是 2 位）"队长"，
// 再让小L、小R 从队长右边的两头往中间夹逼，凑出目标和。
// depth = 固定几位队长（3Sum 是 1，4Sum 是 2）；LN 是各个动作对应的代码行号。
import { makeRecorder, win, only } from './_kit.js'

const p = (v) => (v < 0 ? `(${v})` : `${v}`)
const fmt = (t) => `[${t.join(',')}]`

export function kSum(rawNums, target, depth, LN) {
  const raw = rawNums.map(String)
  if (!rawNums.length) return only(raw, '请输入至少一个数字。')
  const nums = [...rawNums].sort((a, b) => a - b)
  const cells = nums.map(String)
  const n = nums.length
  const { steps, snap } = makeRecorder(raw)
  const ans = []
  const captain = depth === 1 ? '队长 K' : '队长 K 和 M'

  function S({ a = null, b = null, j = null, k = null, mood = 'calm', marks = {}, s = null, ...rest }) {
    const pointers = []
    if (a !== null) pointers.push({ name: 'K', index: a })
    if (b !== null) pointers.push({ name: 'M', index: b })
    if (j !== null) pointers.push({ name: 'L', index: j, mood })
    if (k !== null) pointers.push({ name: 'R', index: k, mood })
    const used = {}
    for (let i = 0; i < (a ?? 0); i++) used[i] = 'drop'
    if (a !== null) used[a] = 'add'
    if (b !== null) used[b] = 'add'
    const vars = [{ name: 'target', value: target }]
    if (s !== null) vars.push({ name: 's', value: s })
    vars.push({ name: 'ans', kind: 'set', value: ans.map(fmt) })
    snap({ cells, pointers, marks: { ...used, ...marks }, vars, ...rest })
  }

  snap({
    cells: raw, line: LN.sort,
    vars: [{ name: 'target', value: target }, { name: 'ans', kind: 'set', value: [] }],
    say: '先把数字从小到大排好队。排好序，才能判断"和太大还是太小"该动谁。',
  })
  S({
    line: LN.start,
    say: `排好了。接下来依次选出${captain}，再让小L、小R 从剩下的两头往中间夹逼，凑出和为 ${target} 的组合。`,
  })

  function squeeze(a, b) {
    const lo = b ?? a
    const fixedSum = nums[a] + (b === null ? 0 : nums[b])
    const fixedText = b === null ? p(nums[a]) : `${p(nums[a])} + ${p(nums[b])}`
    let j = lo + 1
    let k = n - 1
    while (j < k) {
      const s = fixedSum + nums[j] + nums[k]
      const expr = `${fixedText} + ${p(nums[j])} + ${p(nums[k])} = ${s}`
      const base = { a, b, j, k, s, window: win(j, k) }
      if (s < target) {
        S({
          ...base, line: [...LN.while, ...LN.lt], marks: { [j]: 'conflict' },
          speaker: 'L', mood: 'surprised',
          say: `${expr}，比 ${target} 小。小R 再往左只会更小，所以只能让小L 往右走（换一个更大的）。`,
        })
        j++
      } else if (s > target) {
        S({
          ...base, line: [...LN.while, ...LN.gt], marks: { [k]: 'conflict' },
          speaker: 'R', mood: 'surprised',
          say: `${expr}，比 ${target} 大。小L 再往右只会更大，所以只能让小R 往左走（换一个更小的）。`,
        })
        k--
      } else {
        const t = b === null ? [nums[a], nums[j], nums[k]] : [nums[a], nums[b], nums[j], nums[k]]
        ans.push(t)
        S({
          ...base, line: [...LN.while, ...LN.found], marks: { [j]: 'add', [k]: 'add' },
          speaker: 'K', mood: 'happy',
          say: `${expr}，正好等于 ${target}！记下 ${fmt(t)}。然后两人各往里走一步，并跳过和刚才相同的数，免得记重复。`,
        })
        j++
        while (j < k && nums[j] === nums[j - 1]) j++
        k--
        while (j < k && nums[k] === nums[k + 1]) k--
      }
    }
  }

  for (let a = 0; a < n - (depth + 1); a++) {
    if (a > 0 && nums[a] === nums[a - 1]) {
      S({
        a, line: LN.dupA, marks: { [a]: 'conflict' }, speaker: 'K', mood: 'surprised',
        say: `换下一位队长：第 ${a} 位是「${nums[a]}」，和上一位一样，再选它会得到一模一样的答案，跳过。`,
      })
      continue
    }
    if (depth === 1) squeeze(a, null)
    else {
      for (let b = a + 1; b < n - 2; b++) {
        if (b > a + 1 && nums[b] === nums[b - 1]) {
          S({
            a, b, line: LN.dupB, marks: { [b]: 'conflict' }, speaker: 'K', mood: 'surprised',
            say: `第二位队长 M 是「${nums[b]}」，和上一位一样，跳过。`,
          })
          continue
        }
        squeeze(a, b)
      }
    }
  }

  S({
    line: LN.ret, marks: {},
    say: `所有队长都试过了，一共找到 ${ans.length} 组，答案 = ${JSON.stringify(ans)}。`,
  })
  return steps
}
