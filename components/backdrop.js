import { useEffect, useRef } from 'react'

// Where the glow's center can wander, in viewport units. It starts at 85vw / 10vh
// (top right) and drifts to random spots across the top of the page.
const X_RANGE = [15, 88]
const Y_RANGE = [4, 12]
const START = { x: 85, y: 10 }
// Each move glides for this long (keep in sync with the transition in globals.css)...
const MOVE_MS = 14000
// ...and only targets spots at least this far away, so every move is noticeable.
const MIN_DISTANCE = 20

const between = ([min, max]) => min + Math.random() * (max - min)

// The page's background glow. Its styles live in styles/globals.css (see "Page background").
// Color changes are CSS crossfades; this component only adds the slow random drift.
export default function Backdrop() {
  const moverRef = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let current = START
    let timer

    function move() {
      let next
      do {
        next = { x: between(X_RANGE), y: between(Y_RANGE) }
      } while (Math.hypot(next.x - current.x, next.y - current.y) < MIN_DISTANCE)
      current = next
      if (moverRef.current) {
        moverRef.current.style.transform =
          `translate3d(${next.x - START.x}vw, ${next.y - START.y}vh, 0)`
      }
      // Pause a moment at each spot before heading to the next one.
      timer = setTimeout(move, MOVE_MS + between([1000, 4000]))
    }

    // Hold the starting position briefly so the page settles first.
    timer = setTimeout(move, 3000)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="backdrop" aria-hidden="true">
      <div className="backdrop-mover" ref={moverRef}>
        <div className="backdrop-glow backdrop-glow-1" />
        <div className="backdrop-glow backdrop-glow-2" />
        <div className="backdrop-glow backdrop-glow-3" />
      </div>
      <div className="backdrop-grain" />
    </div>
  )
}
