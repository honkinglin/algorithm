<script setup>
// 通用的算法分步播放器。
//
// 用法：每道题写一个 tracer（见 theme/tracers/），它接收输入对象、返回步骤数组。
//
// fields 描述输入框，tracer 收到 { [key]: 解析后的值 }：
//   { key: 's',    label: 's =',    value: 'abcabcbb', type: 'string' }  → 字符串
//   { key: 'nums', label: 'nums =', value: '2,3,1,2',  type: 'nums' }    → 数字数组（任意分隔符）
//   { key: 'k',    label: 'k =',    value: '2',        type: 'int' }     → 整数
// presets: [{ s: 'dvdf' }, { nums: '1,1,0', k: '1', label: '可选的显示名' }]
// 每一步的结构：
//   {
//     cells, window, marks, best, pointers   → 交给 ArrayStage 画面
//     line:    number | number[]             → 高亮的代码行（从 1 开始）
//     say:     string                       → 这一步的旁白（故事口吻）
//     speaker: 'L' | 'R' | null              → 谁在说话
//     mood:    'calm' | 'happy' | 'surprised'
//     list / lists: 链表题：用 ListStage 画节点和 next 箭头（不需要数组时 cells 写 []），结构见 ListStage.vue
//     tree / trees: 二叉树题：用 TreeStage 画树（不需要数组时 cells 写 []），结构见 TreeStage.vue
//     table:   { rows: [{ label?, cells, marks?, notes? }], cols? } → 动态规划题：画 dp 表（不需要数组时 cells 写 []），见 TableStage.vue
//     stack:   { items, marks?, type?: 'stack' | 'queue', label? } → 栈 / 队列题：在数组舞台旁边多画一个容器（见 StackStage）
//     vars:    [{ name, value, kind?: 'set' | 'map' }] → 变量面板
//              set 的 value 是数组；map 的 value 是对象，显示成 a×2 b×1（不想显示的键请在 tracer 里删掉）
//   }
import { ref, computed, watch, onBeforeUnmount } from 'vue'
import { useData } from 'vitepress'
import ArrayStage from './ArrayStage.vue'
import StackStage from './StackStage.vue'
import ListStage from './ListStage.vue'
import TreeStage from './TreeStage.vue'
import TableStage from './TableStage.vue'
import Buddy from './Buddy.vue'

const props = defineProps({
  tracer: { type: Function, required: true },
  code: { type: String, default: '' },
  fields: { type: Array, required: true },
  presets: { type: Array, default: () => [] },
  maxLength: { type: Number, default: 14 },
})

// 界面文字随站点语言切换（docs/.vitepress/zh.mts、en.mts 里的 lang）
const UI = {
  zh: {
    input: '输入', run: '运行', first: '第一步', prev: '上一步 (←)', next: '下一步 (→)', last: '最后一步',
    play: '▶ 播放', pause: '⏸ 暂停', playTip: '播放 (空格)', pauseTip: '暂停 (空格)',
    scrub: '跳到某一步', speed: '播放速度', slow: '慢', mid: '中', fast: '快',
    hint: '提示：点一下播放器后，可以用 ← → 单步，空格播放/暂停。',
  },
  en: {
    input: 'Input', run: 'Run', first: 'First step', prev: 'Previous (←)', next: 'Next (→)', last: 'Last step',
    play: '▶ Play', pause: '⏸ Pause', playTip: 'Play (Space)', pauseTip: 'Pause (Space)',
    scrub: 'Jump to step', speed: 'Speed', slow: 'Slow', mid: 'Normal', fast: 'Fast',
    hint: 'Tip: click the player, then use ← → to step and Space to play/pause.',
  },
}
const { lang } = useData()
const t = computed(() => (String(lang.value).startsWith('zh') ? UI.zh : UI.en))

const initial = () => Object.fromEntries(props.fields.map((f) => [f.key, String(f.value ?? '')]))
const draft = ref(initial())
const applied = ref(initial())

function parse(raw) {
  const out = {}
  for (const f of props.fields) {
    const v = raw[f.key] ?? ''
    if (f.type === 'nums') out[f.key] = (v.match(/-?\d+/g) || []).map(Number).slice(0, props.maxLength)
    else if (f.type === 'int') out[f.key] = Number.parseInt(v, 10) || 0
    else out[f.key] = v.slice(0, props.maxLength)
  }
  return out
}
const steps = computed(() => props.tracer(parse(applied.value)))

const presetLabel = (p) =>
  p.label ||
  props.fields
    .filter((f) => f.key in p)
    .map((f) => {
      const v = String(p[f.key])
      if (f.type === 'nums') return `[${v}]`
      if (f.type === 'int') return `${f.key}=${v}`
      return `"${v}"`
    })
    .join(', ')
const idx = ref(0)
const cur = computed(() => steps.value[Math.min(idx.value, steps.value.length - 1)])
const curLists = computed(() => cur.value?.lists ?? (cur.value?.list ? [cur.value.list] : null))
const curTrees = computed(() => cur.value?.trees ?? (cur.value?.tree ? [cur.value.tree] : null))
const codeLines = computed(() => props.code.replace(/\n$/, '').split('\n'))
const activeLines = computed(() => new Set([].concat(cur.value?.line ?? [])))

const playing = ref(false)
const speed = ref(1100)
let timer = null

function stop() {
  playing.value = false
  clearInterval(timer)
  timer = null
}
function play() {
  if (idx.value >= steps.value.length - 1) idx.value = 0
  playing.value = true
  timer = setInterval(() => {
    if (idx.value < steps.value.length - 1) idx.value++
    else stop()
  }, speed.value)
}
const toggle = () => (playing.value ? stop() : play())
const go = (i) => {
  stop()
  idx.value = Math.max(0, Math.min(steps.value.length - 1, i))
}
watch(speed, () => { if (playing.value) { stop(); play() } })
watch(steps, () => go(0))
onBeforeUnmount(stop)

function apply(preset) {
  if (preset) {
    const next = { ...draft.value }
    for (const f of props.fields) if (f.key in preset) next[f.key] = String(preset[f.key])
    draft.value = next
  }
  applied.value = { ...draft.value }
}
const fmtMap = (o) => Object.entries(o)

function onKey(e) {
  if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT') return
  if (e.key === 'ArrowRight') { e.preventDefault(); go(idx.value + 1) }
  else if (e.key === 'ArrowLeft') { e.preventDefault(); go(idx.value - 1) }
  else if (e.key === ' ') { e.preventDefault(); toggle() }
}
</script>

<template>
  <div class="player" tabindex="0" @keydown="onKey">
    <form class="p-input" @submit.prevent="apply()">
      <label v-for="f in fields" :key="f.key">
        <span>{{ f.label || f.key }}</span>
        <input
          v-model="draft[f.key]"
          :class="'t-' + (f.type || 'string')"
          :maxlength="f.type === 'nums' ? 60 : f.type === 'int' ? 6 : maxLength"
          spellcheck="false"
        />
      </label>
      <button type="submit" class="btn primary">{{ t.run }}</button>
      <span class="presets">
        <button v-for="(p, i) in presets" :key="i" type="button" class="chip" @click="apply(p)">{{ presetLabel(p) }}</button>
      </span>
    </form>

    <div v-if="cur" class="stages" :class="{ withStack: cur.stack }">
      <ListStage v-if="curLists" :lists="curLists" />
      <TreeStage v-if="curTrees" :trees="curTrees" />
      <TableStage v-if="cur.table" :rows="cur.table.rows" :cols="cur.table.cols" />
      <ArrayStage
        v-if="cur.cells?.length || !(curLists || curTrees || cur.table)"
        :cells="cur.cells"
        :window="cur.window"
        :marks="cur.marks"
        :best="cur.best"
        :pointers="cur.pointers"
      />
      <StackStage
        v-if="cur.stack"
        :items="cur.stack.items"
        :marks="cur.stack.marks"
        :type="cur.stack.type"
        :label="cur.stack.label"
      />
    </div>

    <div v-if="cur" class="say" :class="'s' + (cur.speaker || 'N')" aria-live="polite">
      <Buddy v-if="cur.speaker" :who="cur.speaker" :mood="cur.mood || 'calm'" :size="30" />
      <span v-else class="narrator">📖</span>
      <p>{{ cur.say }}</p>
    </div>

    <div class="panes">
      <div class="vars">
        <div v-for="v in cur?.vars || []" :key="v.name" class="var">
          <code class="vname">{{ v.name }}</code>
          <span v-if="v.kind === 'set'" class="set">
            <span class="brace">{</span>
            <span v-for="x in v.value" :key="x" class="item">{{ x }}</span>
            <span class="brace">}</span>
          </span>
          <span v-else-if="v.kind === 'map'" class="set">
            <span class="brace">{</span>
            <span v-for="[x, n] in fmtMap(v.value)" :key="x" class="item">{{ x }}×{{ n }}</span>
            <span class="brace">}</span>
          </span>
          <code v-else class="vval">{{ v.value }}</code>
        </div>
      </div>
      <pre class="code"><code><span
        v-for="(ln, i) in codeLines"
        :key="i"
        class="ln"
        :class="{ on: activeLines.has(i + 1) }"
      ><i>{{ i + 1 }}</i>{{ ln || ' ' }}
</span></code></pre>
    </div>

    <div class="controls">
      <button class="btn" :title="t.first" @click="go(0)">⏮</button>
      <button class="btn" :title="t.prev" @click="go(idx - 1)">◀</button>
      <button class="btn primary play" :title="playing ? t.pauseTip : t.playTip" @click="toggle">
        {{ playing ? t.pause : t.play }}
      </button>
      <button class="btn" :title="t.next" @click="go(idx + 1)">▶</button>
      <button class="btn" :title="t.last" @click="go(steps.length - 1)">⏭</button>
      <input
        class="scrub"
        type="range"
        min="0"
        :max="steps.length - 1"
        :value="idx"
        :aria-label="t.scrub"
        @input="go(+$event.target.value)"
      />
      <span class="count">{{ idx + 1 }} / {{ steps.length }}</span>
      <select v-model.number="speed" :aria-label="t.speed">
        <option :value="1800">{{ t.slow }}</option>
        <option :value="1100">{{ t.mid }}</option>
        <option :value="550">{{ t.fast }}</option>
      </select>
    </div>
    <p class="hint">{{ t.hint }}</p>
  </div>
</template>

<style scoped>
.player {
  border: 1px solid var(--vp-c-divider); border-radius: 12px;
  background: var(--vp-c-bg-soft); padding: 14px; margin: 18px 0;
  display: flex; flex-direction: column; gap: 12px; outline: none;
}
.player:focus-visible { box-shadow: 0 0 0 2px var(--vp-c-brand-1); }

.p-input { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; font-size: 14px; }
.p-input label { display: flex; align-items: center; gap: 6px; }
.p-input input {
  font-family: var(--vp-font-family-mono); padding: 3px 8px; width: 11em;
  border: 1px solid var(--vp-c-divider); border-radius: 6px; background: var(--vp-c-bg);
}
.p-input input.t-int { width: 4.5em; }
.p-input input.t-nums { width: 13em; }
.presets { display: flex; gap: 6px; flex-wrap: wrap; }
.chip {
  font-family: var(--vp-font-family-mono); font-size: 12px; padding: 1px 8px;
  border-radius: 999px; border: 1px solid var(--vp-c-divider); color: var(--vp-c-text-2);
}
.chip:hover { border-color: var(--vp-c-brand-1); color: var(--vp-c-brand-1); }

.btn {
  padding: 3px 10px; border-radius: 6px; font-size: 13px;
  border: 1px solid var(--vp-c-divider); background: var(--vp-c-bg);
}
.btn:hover { border-color: var(--vp-c-brand-1); }
.btn.primary { background: var(--vp-button-brand-bg); border-color: var(--vp-button-brand-border); color: var(--vp-button-brand-text); }
.btn.play { min-width: 74px; }

.stages { display: flex; flex-wrap: wrap; align-items: flex-start; justify-content: center; gap: 8px 24px; }
.stages > :first-child { min-width: 0; max-width: 100%; }
.withStack > :first-child { flex: 1 1 260px; }
.say {
  display: flex; align-items: center; gap: 10px; min-height: 58px;
  padding: 8px 12px; border-radius: 10px; background: var(--vp-c-bg);
  border-left: 4px solid var(--vp-c-text-3);
}
.say p { margin: 0; font-size: 14.5px; line-height: 1.6; }
.sL { border-left-color: #3b82f6; }
.sR { border-left-color: #f97316; }
.sK { border-left-color: #22c55e; }
.sM { border-left-color: #14b8a6; }
.narrator { font-size: 22px; width: 30px; text-align: center; }

.panes { display: flex; flex-direction: column; gap: 10px; }
.vars { display: flex; flex-wrap: wrap; gap: 6px 18px; font-size: 13px; padding: 0 4px; }
.var { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
.vname { font-weight: 600; }
.vval { color: var(--vp-c-brand-1); }
.set { display: inline-flex; gap: 3px; align-items: center; flex-wrap: wrap; }
.brace { color: var(--vp-c-text-3); }
.item {
  font-family: var(--vp-font-family-mono); font-size: 12px; padding: 0 6px;
  border-radius: 4px; background: var(--vp-c-brand-soft); color: var(--vp-c-brand-1);
}

.code {
  margin: 0; padding: 8px 0; border-radius: 8px; background: var(--vp-code-block-bg);
  font-size: 12.5px; line-height: 1.65; overflow-x: auto;
}
.ln { display: block; padding: 0 12px 0 0; white-space: pre; transition: background .2s; }
.ln i { display: inline-block; width: 2.6em; text-align: right; padding-right: 1em; color: var(--vp-c-text-3); font-style: normal; user-select: none; }
.ln.on { background: rgba(249, 115, 22, .18); box-shadow: inset 3px 0 0 #f97316; }

.controls { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; font-size: 13px; }
.scrub { flex: 1; min-width: 100px; accent-color: var(--vp-c-brand-1); }
.count { font-family: var(--vp-font-family-mono); color: var(--vp-c-text-2); min-width: 4.5em; text-align: center; }
.controls select { border: 1px solid var(--vp-c-divider); border-radius: 6px; padding: 2px 4px; background: var(--vp-c-bg); }
.hint { margin: 0 !important; font-size: 12px; color: var(--vp-c-text-3); }
</style>
