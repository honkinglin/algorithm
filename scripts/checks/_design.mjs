// 设计类检查文件共用：JS 侧把操作列表跑一遍，没有返回值记 null
export const run = (make) => `(...init) => { const ops = init.pop(); const o = ${make}; return ops.map(([f, ...a]) => { const r = o[f](...a); return r === undefined ? null : r }) }`
