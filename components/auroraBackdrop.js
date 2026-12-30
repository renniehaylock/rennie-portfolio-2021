import { useEffect, useRef } from 'react'
import { mountAurora } from '../lib/aurora'
import { PRIMARY } from '../lib/auroraThemes'

// The animated aurora behind every page (styled as .aurora-backdrop in globals.css).
// - theme: a look from lib/auroraThemes.js.
// - avoidSelector: an element the aurora stays above, e.g. the page's content.
//
// The canvas is created here rather than rendered by React, so every mount (including
// React's dev double-mount and hot reloads) gets a fresh WebGL context instead of
// reusing one that was just released. If WebGL fails for good, the layer is hidden and
// the page's plain background shows.
export default function AuroraBackdrop({ theme = PRIMARY, avoidSelector }) {
  const hostRef = useRef(null)

  useEffect(() => {
    const host = hostRef.current
    let canvas, unmount, stopped = false

    function start() {
      canvas = document.createElement('canvas')
      host.style.display = ''
      host.appendChild(canvas)
      unmount = mountAurora(canvas, theme, {
        avoidEl: avoidSelector ? document.querySelector(avoidSelector) : null,
        onFail: canRetry => {
          // Deferred, so we never tear down from inside mountAurora's own call stack.
          setTimeout(() => {
            if (stopped) return
            stop()
            if (canRetry) start()
            else host.style.display = 'none'
          })
        },
      })
    }
    function stop() {
      unmount?.()
      unmount = null
      canvas?.remove()
    }

    start()
    return () => { stopped = true; stop() }
  }, [theme, avoidSelector])

  return <div ref={hostRef} className="aurora-backdrop" aria-hidden="true" />
}
