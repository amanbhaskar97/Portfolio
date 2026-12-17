const colors = ['#c98f1d', '#e0b64a', '#1f4d4a', '#8c2f2a', '#d9a634', '#6b4a22', '#efcf78', '#3b6b5e', '#b5761b', '#e8c25c']

type Book = { x: number; width: number; height: number; color: string; banded: boolean }

/** Fills a row with spines of varied size. Fixed arithmetic, so the shelf never changes between renders. */
function fillRow(seed: number): Book[] {
  const books: Book[] = []
  let x = 0
  for (let i = seed; x < 1200; i++) {
    const width = Math.min(26 + ((i * 37) % 31), 1200 - x)
    const height = 190 + ((i * 53) % 46)
    books.push({ x, width, height, color: colors[(i * 7 + (i % 3)) % colors.length], banded: i % 3 !== 0 })
    x += width
  }
  return books
}

const rows = [fillRow(3), fillRow(17)]

export function Shelf() {
  return (
    <svg className="fixed inset-0 -z-10 size-full" aria-hidden="true">
      <defs>
        <linearGradient id="spine" x1="0" x2="1">
          <stop offset="0" stopColor="#000" stopOpacity=".4" />
          <stop offset=".25" stopColor="#fff" stopOpacity=".16" />
          <stop offset=".7" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity=".35" />
        </linearGradient>
        <pattern id="shelf" width="1200" height="520" patternUnits="userSpaceOnUse">
          <rect width="1200" height="520" fill="#3a230c" />
          {rows.map((books, row) => (
            <g key={row} transform={`translate(0 ${row * 260})`}>
              {books.map(({ x, width, height, color, banded }) => (
                <g key={x} transform={`translate(${x} ${244 - height})`}>
                  <rect width={width} height={height} rx="2" fill={color} />
                  {banded && (
                    <g fill="#f3dfa2" opacity=".65">
                      <rect y="18" width={width} height="2" />
                      <rect y="24" width={width} height="1" />
                      <rect x={width / 2 - 2.5} y="46" width="5" height={height * 0.36} rx="1" />
                      <rect y={height - 26} width={width} height="2" />
                    </g>
                  )}
                  <rect width={width} height={height} rx="2" fill="url(#spine)" />
                </g>
              ))}
              <rect y="244" width="1200" height="16" fill="#a9742c" />
              <rect y="244" width="1200" height="2" fill="#d9a95a" />
              <rect y="257" width="1200" height="3" fill="#5c3a12" />
            </g>
          ))}
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#shelf)" />
    </svg>
  )
}
