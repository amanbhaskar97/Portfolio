export type Token = { text: string; kind: 'plain' | 'comment' | 'string' | 'number' | 'keyword' | 'control' | 'type' | 'call' | 'key' }

const declared =
  'abstract|async|boolean|class|const|def|export|extends|false|final|from|function|implements|import|in|int|interface|is|lambda|let|new|not|null|None|of|package|private|public|record|self|static|true|type|typeof|void'
const control = 'and|await|break|case|catch|else|finally|for|if|or|raise|return|switch|throw|try|while'

// Order matters: comments and strings first, so keywords inside them are left alone
const pattern = new RegExp(
  [
    String.raw`(?<comment>\/\*[\s\S]*?\*\/|\/\/[^\n]*|(?<=^|\s)#[^\n]*|"""[\s\S]*?""")`,
    String.raw`(?<key>"[^"\n]*"(?=\s*:))`,
    String.raw`(?<string>"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|\`[^\`]*\`)`,
    String.raw`(?<number>\b\d+(?:\.\d+)?\b)`,
    String.raw`\b(?<control>${control})\b`,
    String.raw`\b(?<keyword>${declared})\b`,
    String.raw`\b(?<type>[A-Z]\w*[a-z]\w*)\b`,
    String.raw`\b(?<call>[a-z_]\w*)(?=\()`,
  ].join('|'),
  'g',
)

/** A small highlighter for the short samples on this site. Returns tokens grouped by line. */
export function highlight(code: string): Token[][] {
  const tokens: Token[] = []
  let end = 0
  for (const match of code.matchAll(pattern)) {
    if (match.index > end) tokens.push({ text: code.slice(end, match.index), kind: 'plain' })
    const kind = Object.entries(match.groups ?? {}).find(([, value]) => value !== undefined)![0] as Token['kind']
    tokens.push({ text: match[0], kind })
    end = match.index + match[0].length
  }
  tokens.push({ text: code.slice(end), kind: 'plain' })

  const lines: Token[][] = [[]]
  for (const { text, kind } of tokens) {
    text.split('\n').forEach((part, index) => {
      if (index > 0) lines.push([])
      if (part) lines.at(-1)!.push({ text: part, kind })
    })
  }
  return lines
}
