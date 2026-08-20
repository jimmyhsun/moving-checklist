const COLORS = [
  '#f472b6',
  '#fb7185',
  '#f59e0b',
  '#facc15',
  '#34d399',
  '#22d3ee',
  '#818cf8',
  '#c084fc',
]

/** 產生一次五彩紙屑效果，pieces 越多越熱鬧 */
export function fireConfetti(pieces = 120) {
  if (typeof document === 'undefined') return
  const layer = document.createElement('div')
  layer.style.position = 'fixed'
  layer.style.inset = '0'
  layer.style.pointerEvents = 'none'
  layer.style.zIndex = '60'
  document.body.appendChild(layer)

  for (let i = 0; i < pieces; i++) {
    const piece = document.createElement('span')
    piece.className = 'confetti-piece'
    const startX = Math.random() * 100 - 50 // -50vw ~ 50vw
    const endX = startX + (Math.random() * 60 - 30)
    const dur = 2.5 + Math.random() * 2
    const delay = Math.random() * 0.6
    piece.style.setProperty('--x', `${startX}vw`)
    piece.style.setProperty('--x-end', `${endX}vw`)
    piece.style.setProperty('--dur', `${dur}s`)
    piece.style.animationDelay = `${delay}s`
    piece.style.background = COLORS[i % COLORS.length]
    piece.style.transform = `rotate(${Math.random() * 360}deg)`
    layer.appendChild(piece)
  }

  window.setTimeout(() => layer.remove(), 6000)
}
