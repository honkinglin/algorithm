// Leetcode 1472 · 设计浏览器历史记录
// 故事：书签夹在一排网页上：后退前进只是移动书签；打开新网页就把书签右边的全撕掉。
import { makeRecorder, only } from './_kit.js'
import { parseOps } from './_ops.js'
import { T } from './_lang.js'

export const code = `class BrowserHistory:
    def __init__(self, homepage):
        self.pages = [homepage]
        self.cur = 0
    def visit(self, url):
        del self.pages[self.cur + 1:]
        self.pages.append(url)
        self.cur += 1
    def back(self, steps):
        self.cur = max(0, self.cur - steps)
        return self.pages[self.cur]
    def forward(self, steps):
        self.cur = min(len(self.pages) - 1, self.cur + steps)
        return self.pages[self.cur]
`

export function trace({ homepage = '', ops = [] } = {}) {
  const list = parseOps(ops, { v: 'visit', b: 'back', f: 'forward' }, 'v')
  const bad = list.some(([f, a]) => !f || a === '' || a === undefined || (f === 'visit' ? String(a).length > 6 : a < 1))
  if (!homepage || homepage.length > 6 || !list.length || list.length > 12 || bad) return only([], T('homepage 和网址最多 6 个字符；操作写成 va;vb;b1;f1（访问、后退、前进），最多 12 个。', 'homepage and urls are at most 6 characters; write operations like va;vb;b1;f1 (visit, back, forward), at most 12.'))
  const { steps, snap } = makeRecorder([])
  const pages = [homepage]
  let cur = 0
  const got = []
  const S = (o) => {
    steps.push({ cells: [...pages], marks: { [cur]: 'add' }, window: null, best: null, pointers: [{ name: 'K', index: cur }], vars: [{ name: 'cur', value: cur }], ...o })
  }
  S({ line: [3, 4], speaker: 'K', say: T(`从首页 ${homepage} 开始。cur 指着当前页。`, `Start on the homepage ${homepage}. cur points at the current page.`) })
  for (const [f, a] of list) {
    if (f === 'visit') {
      const cut = pages.length - cur - 1
      pages.length = cur + 1
      pages.push(a)
      cur++
      got.push(null)
      S({ line: [6, 7, 8], speaker: 'K', say: T(`visit(${a})：${cut ? `先把前面能「前进」的 ${cut} 页撕掉，` : ''}接上新页面。`, `visit(${a}): ${cut ? `discard the ${cut} forward page${cut === 1 ? '' : 's'}, then ` : ''}append the new page.`) })
    } else {
      const to = f === 'back' ? Math.max(0, cur - a) : Math.min(pages.length - 1, cur + a)
      const moved = Math.abs(to - cur)
      cur = to
      got.push(pages[cur])
      S({ line: f === 'back' ? [10, 11] : [13, 14], speaker: 'K', say: T(`${f}(${a})：实际${f === 'back' ? '后退' : '前进'} ${moved} 步，停在 ${pages[cur]}。`, `${f}(${a}): move ${moved} step${moved === 1 ? '' : 's'} ${f === 'back' ? 'back' : 'forward'} and land on ${pages[cur]}.`) })
    }
  }
  const out = JSON.stringify(got)
  S({ line: 14, speaker: 'K', mood: 'happy', say: T(`操作做完了，按顺序列出返回值（没有返回值的操作留空位）。答案 = ${out}。`, `All operations are done; here are the return values in order (a blank when there is none). Answer = ${out}.`) })
  return steps
}
