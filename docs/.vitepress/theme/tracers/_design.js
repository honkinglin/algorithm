// 设计类题共用：记录每次操作的返回值，并生成最后一步的旁白
import { T } from './_lang.js'

export const finalSay = (got) => T(`操作做完了，按顺序列出返回值（没有返回值的操作留空位）。答案 = ${JSON.stringify(got)}。`, `All operations are done; here are the return values in order (a blank when there is none). Answer = ${JSON.stringify(got)}.`)
