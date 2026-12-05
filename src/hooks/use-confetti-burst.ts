"use client"

import { useEffect, useRef } from "react"

import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion"

type ConfettiPiece = {
  x: number
  y: number
  speedX: number
  speedY: number
  rotation: number
  rotationSpeed: number
  width: number
  height: number
  color: string
}

const pieceCount = 70
const burstDuration = 2800
const gravity = 0.06

function readThemeColors() {
  const rootStyles = getComputedStyle(document.documentElement)
  const brandColor = rootStyles.getPropertyValue("--color-brand").trim() || "#3B82F6"
  const primaryColor = rootStyles.getPropertyValue("--content-primary").trim()
  const mutedColor = rootStyles.getPropertyValue("--content-muted").trim()

  return [brandColor, brandColor, primaryColor, mutedColor]
}

function createPiece(viewportWidth: number, colors: string[]): ConfettiPiece {
  return {
    x: viewportWidth * (0.2 + Math.random() * 0.6),
    y: -20 - Math.random() * 120,
    speedX: (Math.random() - 0.5) * 3,
    speedY: 1 + Math.random() * 2,
    rotation: Math.random() * Math.PI,
    rotationSpeed: (Math.random() - 0.5) * 0.2,
    width: 6 + Math.random() * 4,
    height: 3 + Math.random() * 3,
    color: colors[Math.floor(Math.random() * colors.length)],
  }
}

// Drops one short, light burst of confetti on the canvas, then clears it. Skipped when reduced motion is on.
export function useConfettiBurst() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const prefersReducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas?.getContext("2d")

    if (!canvas || !context || prefersReducedMotion) {
      return
    }

    const pixelRatio = window.devicePixelRatio || 1
    const viewportWidth = window.innerWidth
    const viewportHeight = window.innerHeight
    canvas.width = viewportWidth * pixelRatio
    canvas.height = viewportHeight * pixelRatio
    context.scale(pixelRatio, pixelRatio)

    const colors = readThemeColors()
    const pieces = Array.from({ length: pieceCount }, () => createPiece(viewportWidth, colors))
    const startTime = performance.now()
    let frameId = 0

    function drawFrame(now: number) {
      if (!context) {
        return
      }

      const progress = (now - startTime) / burstDuration
      context.clearRect(0, 0, viewportWidth, viewportHeight)

      if (progress >= 1) {
        return
      }

      context.globalAlpha = progress < 0.7 ? 1 : (1 - progress) / 0.3

      for (const piece of pieces) {
        piece.speedY += gravity
        piece.x += piece.speedX + Math.sin(now / 300 + piece.rotation) * 0.4
        piece.y += piece.speedY
        piece.rotation += piece.rotationSpeed

        context.save()
        context.translate(piece.x, piece.y)
        context.rotate(piece.rotation)
        context.fillStyle = piece.color
        context.fillRect(-piece.width / 2, -piece.height / 2, piece.width, piece.height)
        context.restore()
      }

      frameId = requestAnimationFrame(drawFrame)
    }

    frameId = requestAnimationFrame(drawFrame)

    return () => cancelAnimationFrame(frameId)
  }, [prefersReducedMotion])

  return canvasRef
}
