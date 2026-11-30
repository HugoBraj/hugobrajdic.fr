import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { sketchRect } from './sketchPaths'
import './sketch-box.css'

// Nombre de dessins alternés pendant le survol (« line boil » de l'animation 2D)
const FRAMES = 3
const BOIL_MS = 110

/**
 * Contour dessiné à la main, en SVG, à placer DANS l'élément à entourer
 * (en position relative avec `isolation: isolate`, comme .btn et .frame).
 * - Le trait se dessine à l'apparition.
 * - Au survol (ou au toucher), le trait « tremble » comme en animation image par image.
 *   Le survol est écouté sur le lien ou bouton le plus proche, sinon sur le parent.
 * - `fill` ajoute un aplat qui glisse de gauche à droite au survol.
 */
const SketchBox = ({ fill = false, seed }) => {
  const ref = useRef(null)
  const seedRef = useRef(seed ?? Math.floor(Math.random() * 1e9))
  const [size, setSize] = useState({ w: 0, h: 0 })
  const [frame, setFrame] = useState(0)

  // Suit la taille réelle de l'élément parent pour tracer en pixels
  useLayoutEffect(() => {
    const host = ref.current && ref.current.parentElement
    if (!host) return undefined
    const measure = () => setSize({ w: host.offsetWidth, h: host.offsetHeight })
    measure()
    if (typeof ResizeObserver === 'undefined') return undefined
    const observer = new ResizeObserver(measure)
    observer.observe(host)
    return () => observer.disconnect()
  }, [])

  // Tremblement du trait au survol, au focus clavier et brièvement au toucher
  useEffect(() => {
    const host = ref.current && ref.current.parentElement
    if (!host) return undefined
    const trigger = host.closest('a, button') || host
    const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion) return undefined

    let timer = null
    let stopTimer = null
    const start = () => {
      if (!timer) timer = setInterval(() => setFrame((n) => (n + 1) % FRAMES), BOIL_MS)
    }
    const stop = () => {
      clearInterval(timer)
      timer = null
      setFrame(0)
    }
    const onEnter = (e) => { if (e.pointerType === 'mouse') start() }
    const onLeave = (e) => { if (e.pointerType === 'mouse') stop() }
    const onTouch = () => {
      start()
      clearTimeout(stopTimer)
      stopTimer = setTimeout(stop, 450)
    }

    trigger.addEventListener('pointerenter', onEnter)
    trigger.addEventListener('pointerleave', onLeave)
    trigger.addEventListener('focus', start)
    trigger.addEventListener('blur', stop)
    trigger.addEventListener('touchstart', onTouch, { passive: true })
    return () => {
      trigger.removeEventListener('pointerenter', onEnter)
      trigger.removeEventListener('pointerleave', onLeave)
      trigger.removeEventListener('focus', start)
      trigger.removeEventListener('blur', stop)
      trigger.removeEventListener('touchstart', onTouch)
      clearInterval(timer)
      clearTimeout(stopTimer)
    }
  }, [])

  const { w, h } = size
  const frames = useMemo(
    () => (w && h ? Array.from({ length: FRAMES }, (_, k) => sketchRect(w, h, seedRef.current + k * 7919)) : null),
    [w, h]
  )

  return (
    <svg
      ref={ref}
      className="sketchbox"
      viewBox={w && h ? `0 0 ${w} ${h}` : undefined}
      aria-hidden="true"
      focusable="false"
    >
      {frames && (
        <>
          {fill && <path className="sketchbox__fill" d={frames[frame].fill} />}
          <path className="sketchbox__main" d={frames[frame].main} pathLength="1" />
          <path className="sketchbox__echo" d={frames[frame].echo} />
        </>
      )}
    </svg>
  )
}

export default SketchBox
