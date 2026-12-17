# 讲解型题解编写指南

这份文档说明怎么把一道题改写成"故事 + 动画"的讲解型题解。样板页面是
[docs/zh/sliding-window/3.md](docs/zh/sliding-window/3.md)，新页面照着它写即可。

> 流程：**先写中文版** → 确认无误后再翻译成英文版（翻译规则见
> [.github/copilot-instructions.md](.github/copilot-instructions.md)）。

## 1. 页面结构

按下面的顺序组织，没有内容的小节可以省略：

| 小节 | 写什么 |
| --- | --- |
| 题目描述 + 示例 | 保持原样 |
| `## 🎬 故事：……` | 四格漫画 + "故事 ↔ 代码"对照表 |
| `## 🤔 先想最笨的办法` | 暴力解法，以及它**慢在哪里**（浪费了什么重复工作） |
| `## 💡 关键洞察` | 一个 `::: tip` 块，一句话说清核心思想；再解释为什么它是对的 |
| `## ▶️ 一步一步看` | `<AlgoPlayer>` 分步播放器，预设里放一个容易写错的反例 |
| `## 🧩 ……模板` | 这一类题通用的代码骨架 |
| `## 💻 代码实现` | Python + JavaScript，注释用故事里的说法 |
| `## ⚠️ 易错点` | 编号列表；进阶解法放进 `::: details` |
| `## 复杂度分析` | 用故事解释为什么是这个复杂度 |
| `## 🔗 同类题` | 表格：题目 + 这道题和本题的区别 |
| `## 链接` | 力扣国际版、中文版 |

## 2. 故事约定

- **固定角色**：`小L`（蓝色）和 `小R`（橙色）。双指针、滑动窗口里，小L 对应 `left`，小R 对应 `right`。
  其他专题需要新角色时，在 [Buddy.vue](docs/.vitepress/theme/components/Buddy.vue) 的 `COLORS` 里加。
- **每个题型一个故事**，同题型的题复用同一个比喻，只换规则。
  例如滑动窗口统一用"串手链"：字符串 = 一排珠子，窗口 = 手链。
- 故事里的每个元素都要能对应到代码里的某个变量或操作，并在对照表里写出来。
- 语气口语化、句子短；旁白讲"发生了什么 + 为什么"，不要复述代码。

## 3. 组件用法

组件都在 `docs/.vitepress/theme/components/`，已经全局注册，Markdown 里可以直接写。

### 漫画：`<ComicStrip>` + `<ComicPanel>`

```vue
<ComicStrip>
  <ComicPanel
    no="1" title="撞车了"
    :cells="['a','b','c','a']"
    :window="[0, 2]"
    :marks="{ 0: 'conflict', 3: 'conflict' }"
    :pointers="[{ name: 'L', index: 0 }, { name: 'R', index: 3, mood: 'surprised' }]"
    :lines="[
      { who: 'R', text: '又来一颗 a！', mood: 'surprised' },
      { who: 'L', text: '我从尾巴拆。' },
      { who: 'N', text: '旁白用 N。' },
    ]"
    caption="底部的黄色小结"
  />
</ComicStrip>
```

- 属性值是 JS 表达式，**字符串内部只能用单引号**（外层是双引号）。
- `marks` 可选值：`probe`（正在看）、`conflict`（冲突）、`drop`（被移出）、`add`（刚加入）。
- `mood` 可选值：`calm`、`happy`、`surprised`。
- 不想用数组画面时，可以在 `<ComicPanel>` 里放任意内容（默认插槽）。
- **二叉树题**：用 `trees` 属性画树（见 `TreeStage.vue`）：
  `:trees="[{ nodes: [{ v: 3, l: 1, r: 2 }, { v: 9 }, { v: 20 }], root: 0, marks: { 1: 'add' }, labels: [{ name: 'node', id: 0 }], notes: { 1: '1' }, hot: [2] }]"`。`l` / `r` 是 `nodes` 里的下标（没有孩子就不写），`notes` 是节点右下角的小字（比如递归返回值）。tracer 里用 `tracers/_tree.js`：`parse(输入)` 解析力扣层序输入（播放器输入框是 `type: 'string'`，如 `3,9,20,null,null,15,7`），`view(tree, { marks, labels, notes, hot })` 生成画面，`callStack([...])` 生成递归栈（放进步骤的 `stack` 字段），`fmtLevel(tree)` 把树写回层序格式。校验器的检查文件里写 `tree: ['root']`（哪些参数是树）和 `treeOut: true`（返回值也是树），随机树用 `_gen.mjs` 的 `randTree`。
- **链表题**：用 `lists` 属性画节点和 `next` 箭头（见 `ListStage.vue`）：
  `:lists="[{ nodes: ['1','2','3'], next: [null, 0, 1], pointers: [{ name: 'prev', index: 2 }], marks: {}, hot: [0] }]"`。`next` 不写就是 1→2→3→null；`null` 指向末尾的 null；`pointers` 的名字挂在节点上方；`hot` 让这些节点发出的箭头变橙色。tracer 的每一步写 `list: {...}`（不需要数组时 `cells: []`），公共函数在 `tracers/_list.js`。校验器的检查文件里写 `list: ['head']`（哪些参数是链表）和 `listOut: true`（返回值也是链表）。
- **动态规划题**：用 `table` 属性画 dp 表（见 `TableStage.vue`）：
  `:table="{ cols: [0, 1, 2], rows: [{ label: 'dp[i]', cells: [1, 2, ''], marks: { 1: 'warn', 2: 'probe' }, notes: { 1: '迈1步' } }] }"`。每一行是一排格子（一维 DP 写「输入一行 + dp 一行」，二维 DP 每行是网格的一行），`''` 表示还没算（淡淡的问号）；`marks`：`probe` 正在算的格子、`warn` 它依赖的格子（从哪来）、`add` 已确定 / 答案；`notes` 是格子下面的小字；`cols` 默认 0、1、2…，不要传 `false`。tracer 的每一步写 `table: { rows: [...] }`（不需要数组时 `cells: []`）。
- **堆题**：不需要新组件，把堆同时画成数组和树：tracer 里用 `tracers/_heap.js` 的 `Heap({ before, show, note, word, emit })`（`before(x, y)` 表示 x 是否排在 y 上面，最小堆 `x < y`、最大堆 `x > y`）。`push / pop / replaceTop` 每做一步上浮或下沉就调用一次 `emit(旁白, marks)`，`h.view(marks)` 返回 `{ cells, marks, tree }`，直接展开进 `snap(...)`；`h.build(数组)` 一次性建堆（不汇报每一步）。堆的下标就是树节点的 id，所以数组和树的标记是同一份。
- **网格图 / 图搜索题**：网格直接用 `table`（每行是网格的一行，`marks` 区分当前格 / 路径 / 已访问），递归栈用步骤里的 `stack`（`tracers/_tree.js` 的 `callStack`）。岛屿类共用 `tracers/_grid.js`（`parseGrid` 解析 `110;010;001` 这样的输入，`floodIslands` 生成 DFS 淹岛的步骤）。
- **前缀树 / 多叉树**：`TreeStage` 的节点可以写 `c: [孩子下标…]` 代替 `l` / `r`（叶子按顺序排开，父亲在孩子们的正上方），其余用法同二叉树。注意每一步要把 `c` 数组复制一份（`c: [...n.c]`），不然后面插入的孩子会出现在前面的步骤里。一个类有多个方法的题（如 208），校验器检查文件里写 `cls: { name, init: 0, ops: true }`，查询列表每项是 `['方法名', 参数…]`。
- **回溯题**：把递归画成决策树，用 `tracers/_backtrack.js` 的 `makeSearch()`：`S.enter(标签)` 进入一个选择（返回「撤销了几步」的开场白），`S.record(答案文字)` 记录答案（节点变绿，答案进数组），`S.leave()` 退回，`S.leaf(标签, 'conflict', '剪')` 挂一个被剪枝的小节点，`S.view()` 返回 `{ cells, marks, tree }` 展开进 `snap(...)`。页面里的代码块用现成的，不要在 `## 💻` 里放多余的不可达代码，校验器只跑第一个 python / javascript 代码块。
- **栈 / 队列题**：加一个 `stack` 属性，在珠子旁边多画一个容器（见 `StackStage.vue`）：
  `:stack="{ items: ['(', '['], marks: { 1: 'add' } }"`。`items[0]` 在栈底；队列题加 `type: 'queue'`（0 号在队首，左出右进）；`label` 可改容器名字。

### 分步播放器：`<AlgoPlayer>`

```vue
<script setup>
import { trace, code } from '../../.vitepress/theme/tracers/xxx.js'
</script>

<AlgoPlayer
  :tracer="trace"
  :code="code"
  :fields="[
    { key: 'nums', label: 'nums =', value: '1,1,0,1', type: 'nums' },
    { key: 'k', label: 'k =', value: '2', type: 'int' },
  ]"
  :presets="[{ nums: '1,1,0,1', k: 1 }, { nums: '0,0,0', k: 0 }]"
/>
```

- `fields` 描述输入框，`type` 可选 `string`（字符串）、`nums`（数字数组，任意分隔符）、`int`（整数）。
- tracer 收到的是解析好的对象，例如 `{ nums: [1, 1, 0, 1], k: 2 }`。
- `presets` 是预设例子，点一下就填进输入框并运行；建议放一个容易写错的反例。
- 播放器的按钮文字会跟着站点语言自动切换，不需要手动翻译。

## 4. 写 tracer

tracer 放在 `docs/.vitepress/theme/tracers/`，文件名用力扣的函数名，例如 `lengthOfLongestSubstring.js`。
它导出两样东西：

- `code`：要展示的 Python 代码（字符串）。
- `trace({ ...输入 })`：**按真实算法执行一遍**，每到一个值得讲的时刻就记录一步，返回步骤数组。

公共工具在 [_kit.js](docs/.vitepress/theme/tracers/_kit.js)：`makeRecorder`（记录步骤）、`win`（窗口区间）、`only`（输入不合法时的提示）等。可以参考 `minSubArrayLen.js` 这类短小的 tracer 来写。

每一步的结构：

```js
{
  cells: ['a', 'b'],         // 数组 / 字符串的每一格
  window: [l, r] | null,     // 当前窗口（闭区间）
  marks: { 3: 'conflict' },  // 单个格子的状态：probe / conflict / drop / add / warn / ext
  best: [l, r] | null,       // 目前最佳答案（绿色虚线）
  pointers: [{ name: 'L', index: 0, mood: 'calm' }],
  stack: { items: ['(', '['], marks: { 1: 'add' }, type: 'stack' }, // 可选：栈 / 队列题，在数组旁边多画一个容器
  line: 7 | [8, 9],          // 高亮的代码行，从 1 开始，对应 code
  speaker: 'L' | 'R' | null, // 谁在说话，null 表示旁白
  mood: 'happy',             // 说话人的表情
  say: '小L 拆下尾巴的「a」……',
  vars: [{ name: 'seen', kind: 'set', value: ['a'] }, { name: 'cnt', kind: 'map', value: { a: 2 } }, { name: 'left', value: 0 }],
}
```

注意：

- **步数控制在 10～40 步**。合并没有信息量的步骤，比如"检查 + 通过"可以合成一步。
- 改了 `code` 一定要同步检查 `line` 行号。
- 处理空输入。

## 5. 检查

每道题写一个检查文件 `scripts/checks/<题号>.mjs`（格式见 [209.mjs](scripts/checks/209.mjs)），然后运行：

```bash
node scripts/verify-explainer.mjs scripts/checks/<题号>.mjs
```

它会用随机输入对比暴力解，检查三样东西：tracer 动画的答案（读最后一步旁白里的 `答案 = X`）、页面上的 Python 代码、页面上的 JavaScript 代码；同时检查页面结构、代码行号和旁白里有没有 `undefined`。

改了组件或公共代码后，可以一次跑全部：

```bash
node scripts/verify-explainer.mjs scripts/checks/[0-9]*.mjs
```

本地预览：

```bash
npm run docs:dev
```

提交前跑一次 `npm run docs:build`，确认能构建成功。

## 6. 让 Copilot 批量生成

Copilot Chat 里输入 `/story-explainer`，再写要处理的题目（例如"双指针专题的 11、15、42"）；
什么都不写，它会自己运行 `node scripts/list-pending.mjs --next` 挑下一批。

查看进度：

```bash
node scripts/list-pending.mjs
```

做不了的题（例如现有组件画不出来）在页面第一行加 `<!-- explainer: skip 原因 -->`，之后就不会再被挑出来。
完整要求在 [.github/prompts/story-explainer.prompt.md](.github/prompts/story-explainer.prompt.md)，它会按本指南写页面、写检查文件并跑校验。
