// 随机二叉树与层序输出（106 / 109 / 617 / 654 / 687 / 701 共用）
export const level = (root) => { const out = [], q = [root]; while (q.length) { const n = q.shift(); if (!n) { out.push(null); continue } out.push(n.v); q.push(n.l, n.r) } while (out.length && out.at(-1) === null) out.pop(); return out }
