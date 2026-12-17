import { expect, test } from 'vitest'
import { highlight } from '@/lib/highlight'

test('keeps every character and line', () => {
  const code = 'const a = "if"; // for\n\n/* two\nlines */ return 4'
  expect(highlight(code).map((line) => line.map(({ text }) => text).join('')).join('\n')).toBe(code)
})

test('leaves keywords inside strings and comments alone', () => {
  const [line] = highlight('"return" // if')
  expect(line.filter(({ kind }) => kind !== 'plain').map(({ kind }) => kind)).toEqual(['string', 'comment'])
})
