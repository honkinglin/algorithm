// 堆题共用：一个会「边做边汇报」的堆。每次上浮 / 下沉的一步都会调用 emit(旁白, marks)，tracer 把它变成动画的一步。
// 堆同时画成「数组」（cells）和「完全二叉树」（tree），两者的下标是同一个：下标 i 的孩子是 2i+1 和 2i+2。
// 参数：before(x, y) = x 是否应该排在 y 的上面（最小堆：x < y；最大堆：x > y）；show(x) = 画在格子里的数字；note(x) = 节点旁边的小字
export function Heap({ before, show = (x) => x, note = null, word = '小', emit }) {
  const a = []
  const s = (x) => String(show(x))
  const treeOf = (marks) => ({
    nodes: a.map((x, i) => ({ v: show(x), l: 2 * i + 1 < a.length ? 2 * i + 1 : null, r: 2 * i + 2 < a.length ? 2 * i + 2 : null })),
    root: a.length ? 0 : null,
    marks,
    notes: note ? Object.fromEntries(a.map((x, i) => [i, note(x)])) : {},
  })
  const view = (marks = {}) => ({ cells: a.map(show), marks, tree: treeOf(marks) })
  const swap = (i, j) => { const t = a[i]; a[i] = a[j]; a[j] = t }

  function siftDown(i, quiet = false) {
    const n = a.length
    for (;;) {
      const l = 2 * i + 1
      const r = l + 1
      let c = -1
      if (l < n) c = l
      if (r < n && before(a[r], a[l])) c = r
      if (c < 0) { if (!quiet) emit(`${s(a[i])} 已经没有孩子了，沉到底，停下。`, { [i]: 'add' }); return }
      if (!before(a[c], a[i])) { if (!quiet) emit(`孩子里更${word}的是 ${s(a[c])}，${s(a[i])} 不比它大小反过来，位置对了，停下。`.replace('不比它大小反过来', `不比它${word === '小' ? '大' : '小'}`), { [i]: 'add', [c]: 'warn' }); return }
      swap(i, c)
      if (!quiet) emit(`孩子里更${word}的是 ${s(a[i])}，比 ${s(a[c])} 更${word}，两个交换：${s(a[c])} 往下沉一层。`, { [c]: 'probe', [i]: 'warn' })
      i = c
    }
  }
  function push(x) {
    a.push(x)
    let i = a.length - 1
    emit(i === 0 ? `${s(x)} 是堆里的第一个，直接当堆顶。` : `${s(x)} 先放在最后一个位置（下标 ${i}），再往上浮。`, { [i]: 'probe' })
    while (i > 0) {
      const p = (i - 1) >> 1
      if (!before(a[i], a[p])) { emit(`父亲是 ${s(a[p])}，${s(a[i])} 不比它更${word}，位置对了，停下。`, { [i]: 'add', [p]: 'warn' }); return }
      swap(i, p)
      emit(`${s(a[p])} 比父亲 ${s(a[i])} 更${word}，两个交换：往上浮一层。${p === 0 ? '到堆顶了。' : ''}`, { [p]: 'probe', [i]: 'warn' })
      i = p
    }
  }
  function pop() {
    const top = a[0]
    const last = a.pop()
    if (!a.length) { emit(`取走堆顶 ${s(top)}，堆空了。`, {}); return top }
    a[0] = last
    emit(`取走堆顶 ${s(top)}。把最后一个 ${s(last)} 挪到堆顶补位，再往下沉。`, { 0: 'probe' })
    siftDown(0)
    return top
  }
  function replaceTop(x) {
    const old = a[0]
    a[0] = x
    emit(`用 ${s(x)} 顶替堆顶（丢掉原来的 ${s(old)}），再往下沉。`, { 0: 'probe' })
    siftDown(0)
  }
  // 一次性建好堆（不汇报每一步）
  function build(items) {
    a.splice(0, a.length, ...items)
    for (let i = (a.length >> 1) - 1; i >= 0; i--) siftDown(i, true)
  }
  return { a, view, push, pop, replaceTop, build, peek: () => a[0] }
}
