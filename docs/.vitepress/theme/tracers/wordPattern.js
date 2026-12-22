// Leetcode 290 · 单词规律
import { only } from './_kit.js'
import { bijection } from './_bijection.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def wordPattern(self, pattern: str, s: str) -> bool:
        words = s.split(' ')
        if len(pattern) != len(words):
            return False
        key_map = {}
        val_map = {}
        for i in range(len(pattern)):
            key = pattern[i]
            val = words[i]
            if key in key_map and key_map[key] != val:
                return False
            if val in val_map and val_map[val] != key:
                return False
            key_map[key] = val
            val_map[val] = key
        return True
`

export function trace({ pattern = '', s = '' } = {}) {
  const p = [...pattern]
  const w = s.split(' ')
  if (!p.length) return only([], T('请输入规律 pattern。', 'Please enter a pattern.'))
  return bijection({
    keys: p, vals: w, kName: T('字母', 'letter'), vName: T('单词', 'word'),
    LN: { len: [4, 5], setup: [6, 7], c1: [8, 9, 10, 11, 12], c2: [8, 9, 10, 13, 14], upd: [8, 9, 10, 15, 16], ret: 17 },
    ok: T('字母和单词一一对应', 'letters and words correspond one to one'), cellOf: (k) => k,
    extra: [{ name: 's', value: s }],
  })
}
