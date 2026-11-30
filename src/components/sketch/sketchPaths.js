// Génération de tracés « faits main » en SVG, déterministes (même graine = même dessin).

// Petit générateur pseudo-aléatoire (mulberry32) : rapide et reproductible.
export const rng = (seed) => {
  let s = seed >>> 0
  return () => {
    s = (s + 0x6d2b79f5) >>> 0
    let t = s
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const f = (n) => n.toFixed(1)

// Un trait de A à B : légèrement courbe, qui dépasse un peu à chaque bout,
// comme un trait de crayon tiré d'un seul geste.
const stroke = (r, x1, y1, x2, y2, wobble) => {
  const len = Math.hypot(x2 - x1, y2 - y1) || 1
  const ux = (x2 - x1) / len
  const uy = (y2 - y1) / len
  const nx = -uy
  const ny = ux
  const jitter = () => (r() - 0.5) * 2 * wobble
  const overshoot = () => (0.3 + r() * 0.7) * Math.min(6, len * 0.06)

  const o1 = overshoot()
  const o2 = overshoot()
  const sx = x1 - ux * o1 + nx * jitter()
  const sy = y1 - uy * o1 + ny * jitter()
  const ex = x2 + ux * o2 + nx * jitter()
  const ey = y2 + uy * o2 + ny * jitter()
  const c1x = x1 + (x2 - x1) * 0.33 + nx * jitter()
  const c1y = y1 + (y2 - y1) * 0.33 + ny * jitter()
  const c2x = x1 + (x2 - x1) * 0.66 + nx * jitter()
  const c2y = y1 + (y2 - y1) * 0.66 + ny * jitter()

  return `M${f(sx)} ${f(sy)}C${f(c1x)} ${f(c1y)} ${f(c2x)} ${f(c2y)} ${f(ex)} ${f(ey)}`
}

const rect = (r, w, h, pad, wobble, shift = 0) => {
  const dx = (r() - 0.5) * shift
  const dy = (r() - 0.5) * shift
  const x1 = pad + dx
  const y1 = pad + dy
  const x2 = w - pad + dx
  const y2 = h - pad + dy
  return [
    stroke(r, x1, y1, x2, y1, wobble),
    stroke(r, x2, y1, x2, y2, wobble),
    stroke(r, x2, y2, x1, y2, wobble),
    stroke(r, x1, y2, x1, y1, wobble)
  ].join('')
}

// Forme pleine aux bords irréguliers, comme un aplat posé au pinceau.
const blob = (r, w, h, pad, wobble) => {
  const j = () => (r() - 0.5) * 2 * wobble
  const pts = [
    [pad + j(), pad + j()],
    [w - pad + j(), pad + j()],
    [w - pad + j(), h - pad + j()],
    [pad + j(), h - pad + j()]
  ]
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`
  for (let i = 0; i < 4; i++) {
    const [ax, ay] = pts[i]
    const [bx, by] = pts[(i + 1) % 4]
    // point de contrôle au milieu du bord, légèrement bombé
    d += `Q${f((ax + bx) / 2 + j())} ${f((ay + by) / 2 + j())} ${f(bx)} ${f(by)}`
  }
  return `${d}Z`
}

/**
 * Contour de boîte en deux passes (un trait principal et un « repassage »
 * plus léger, légèrement décalé) et un aplat pour le fond au survol.
 */
export const sketchRect = (w, h, seed) => {
  const r = rng(seed)
  return {
    main: rect(r, w, h, 3, 1.1),
    echo: rect(r, w, h, 3, 1.7, 1.6),
    fill: blob(r, w, h, 4, 1.4)
  }
}
