// 设计类题共用：把输入框里的简写（"p5;p7;o;t"）解析成操作列表。校验器直接传数组。
// names: { 字母: 方法名 }，字母后面跟参数；strings 里的字母，参数按字符串处理
export function parseOps(v, names, strings = '') {
  if (Array.isArray(v)) return v
  return String(v ?? '').split(/[;；]/).map((s) => s.trim()).filter(Boolean).map((s) => {
    const rest = s.slice(1).trim()
    const args = strings.includes(s[0]) ? [rest] : (rest.match(/-?\d+/g) || []).map(Number)
    return [names[s[0]], ...args]
  })
}
