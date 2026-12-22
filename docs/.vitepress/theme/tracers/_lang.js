// 多语言旁白：共用工具（_grid.js、_heap.js ……）和用它们的 tracer 用 T(中文, 英文) 写旁白。
// 英文版的 tracer（xxx.en.js）在调用前 setLang('en')，调用完再切回 'zh'（见 withLang）。
let L = 'zh'
export const setLang = (l) => { L = l }
export const T = (zh, en) => (L === 'en' ? en : zh)
// 把一个 trace 函数包成英文版：xxx.en.js 里 export const trace = withLang('en', trace)
export const withLang = (lang, fn) => (...args) => {
  const prev = L
  L = lang
  try { return fn(...args) } finally { L = prev }
}
