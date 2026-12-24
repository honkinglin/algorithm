// 两个字符串的二维匹配表（正则、通配符、删除操作共用）
export const matrix = (colStr, rowStr, value, marks = {}) => ({ cols: ['∅', ...colStr], rows: value.map((r, i) => ({ label: i ? rowStr[i - 1] : '∅', cells: r.map((v) => (v === null ? '' : v === true ? 'T' : v === false ? 'F' : String(v))), marks: marks[i] || {} })) })
