import { useEffect, useRef } from 'react'

/**
 * Minimalist interactive dot-matrix & subtle cursor-reactive spotlight background.
 * Respects light/dark themes and prefers-reduced-motion.
 */
export function InteractiveMinimalBg() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let width = 0
    let height = 0
    let rafId = 0
    let time = 0

    const pointer = { x: -9999, y: -9999, targetX: -9999, targetY: -9999, active: false }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = width * dpr
      canvas.height = height * dpr
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const onMove = (e: PointerEvent) => {
      pointer.targetX = e.clientX
      pointer.targetY = e.clientY
      pointer.active = true
    }

    const onLeave = () => {
      pointer.active = false
    }

    resize()
    window.addEventListener('resize', resize, { passive: true })
    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerleave', onLeave, { passive: true })

    const SPACING = 36
    const INFLUENCE_RADIUS = 175

    const draw = () => {
      time += 0.012
      if (pointer.active) {
        pointer.x += (pointer.targetX - pointer.x) * 0.14
        pointer.y += (pointer.targetY - pointer.y) * 0.14
      } else {
        pointer.x += (-9999 - pointer.x) * 0.05
        pointer.y += (-9999 - pointer.y) * 0.05
      }

      const isLight = document.documentElement.getAttribute('data-theme') === 'light'
      ctx.clearRect(0, 0, width, height)

      // Subtle radial cursor glow
      if (pointer.active && pointer.x > -1000) {
        const grad = ctx.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, 260)
        grad.addColorStop(0, isLight ? 'rgba(14, 165, 198, 0.10)' : 'rgba(26, 193, 231, 0.085)')
        grad.addColorStop(0.55, isLight ? 'rgba(140, 49, 197, 0.03)' : 'rgba(231, 215, 179, 0.03)')
        grad.addColorStop(1, 'transparent')
        ctx.fillStyle = grad
        ctx.fillRect(0, 0, width, height)
      }

      const cols = Math.ceil(width / SPACING) + 1
      const rows = Math.ceil(height / SPACING) + 1

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const baseX = c * SPACING
          const baseY = r * SPACING

          // Subtle ambient breath wave
          const wave = reducedMotion ? 0 : Math.sin(time + c * 0.35 + r * 0.25) * 0.85

          let drawX = baseX + wave
          let drawY = baseY + wave * 0.6
          let radius = 1.05
          let alpha = isLight ? 0.14 : 0.13

          const dx = pointer.x - baseX
          const dy = pointer.y - baseY
          const dist = Math.hypot(dx, dy)

          if (pointer.active && dist < INFLUENCE_RADIUS) {
            const factor = 1 - dist / INFLUENCE_RADIUS
            // Gentle magnetic pull toward cursor
            drawX += dx * factor * 0.11
            drawY += dy * factor * 0.11
            radius = 1.05 + factor * 1.55
            alpha = (isLight ? 0.14 : 0.13) + factor * 0.45

            ctx.fillStyle = isLight
              ? `rgba(14, 165, 198, ${alpha.toFixed(3)})`
              : `rgba(26, 193, 231, ${alpha.toFixed(3)})`
          } else {
            ctx.fillStyle = isLight
              ? `rgba(15, 23, 42, ${alpha.toFixed(3)})`
              : `rgba(241, 245, 249, ${alpha.toFixed(3)})`
          }

          ctx.beginPath()
          ctx.arc(drawX, drawY, radius, 0, Math.PI * 2)
          ctx.fill()
        }
      }

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(draw)
      }
    }

    draw()

    return () => {
      window.cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none',
      }}
    />
  )
}
