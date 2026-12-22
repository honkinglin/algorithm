// Leetcode 205 · 同构字符串
import { only } from './_kit.js'
import { bijection } from './_bijection.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def isIsomorphic(self, s: str, t: str) -> bool:
        if len(s) != len(t):
            return False
        key_cache = {}
        val_cache = {}
        for i in range(len(s)):
            key = s[i]
            val = t[i]
            if key in key_cache and key_cache[key] != val:
                return False
            if val in val_cache and val_cache[val] != key:
                return False
            key_cache[key] = val
            val_cache[val] = key
        return True
`

export function trace({ s = '', t = '' } = {}) {
  const a = [...s]
  const b = [...t]
  if (!a.length) return only([], T('请输入至少一个字符。', 'Please enter at least one character.'))
  return bijection({
    keys: a, vals: b, kName: 's', vName: 't',
    LN: { len: [3, 4], setup: [5, 6], c1: [7, 8, 9, 10, 11], c2: [7, 8, 9, 12, 13], upd: [7, 8, 9, 14, 15], ret: 16 },
    ok: T('每个字符都一一对应', 'every character corresponds one to one'), cellOf: (k, i) => `${k}/${b[i] ?? '?'}`,
  })
}
