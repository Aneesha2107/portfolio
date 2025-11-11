"use client"

import { useEffect, useRef } from "react"

export function SakuraPetals() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const petals: Array<{
      element: HTMLDivElement
      x: number
      y: number
      vx: number
      vy: number
      rotation: number
      rotationSpeed: number
      scale: number
    }> = []

    // Create petals
    const createPetal = () => {
      const petal = document.createElement("div")
      const size = Math.random()*3+5

      petal.className = "fixed pointer-events-none"
      petal.style.width = `${size}px`
      petal.style.height = `${size}px`
      petal.style.borderRadius = "50%"
      petal.style.background = `radial-gradient(circle at 30% 30%, rgba(255, 100, 150, 0.9), rgba(192, 24, 107, 0.6))`
      petal.style.boxShadow = `0 0 ${size * 2}px rgba(255, 100, 150, 0.8), 0 0 ${size * 3.5}px rgba(192, 24, 107, 0.5), 0 0 ${size * 5}px rgba(192, 24, 107, 0.2)`
      petal.style.left = Math.random() * window.innerWidth + "px"
      petal.style.top = Math.random() * window.innerHeight - 100 + "px"
      petal.style.zIndex = "5"

      container.appendChild(petal)

      const petalData = {
        element: petal,
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight - 100,
        vx: (Math.random() - 0.5) * 2,
        vy: 2,
        rotation: Math.random() * 360,
        rotationSpeed: Math.random() * 4 - 2,
        scale: 1,
      }

      petals.push(petalData)
      return petalData
    }

    // Create initial petals - Increased count to 50 for more visible effect
    for (let i = 0; i < 20; i++) {
      createPetal()
    }

    
    // Animation loop
    const animate = () => {
      petals.forEach((petal) => {
        // Gravity effect
        petal.vy += 0.00001

        // Wind effect (gentle side-to-side)
        petal.vx += (Math.random() - 0.5) * 0.2

        // Update position
        petal.x += petal.vx
        petal.y += petal.vy

      
      
    
        // Rotation
        petal.rotation += petal.rotationSpeed

        // Wrap around screen
        if (petal.x > window.innerWidth + 10) petal.x = -10
        if (petal.x < -10) petal.x = window.innerWidth + 10
        if (petal.y > window.innerHeight + 10) {
          petal.y = -10
          petal.x = Math.random() * window.innerWidth
        }

        // Update DOM
        petal.element.style.left = petal.x + "px"
        petal.element.style.top = petal.y + "px"
        petal.element.style.transform = `rotate(${petal.rotation}deg) scale(${petal.scale})`

        const glowIntensity = 0.5 + petal.scale * 0.6
        const size = Number.parseFloat(petal.element.style.width)
        petal.element.style.boxShadow = `0 0 ${size * 2 * glowIntensity}px rgba(255, 100, 150, ${0.8 * glowIntensity}), 0 0 ${size * 3.5 * glowIntensity}px rgba(192, 24, 107, ${0.5 * glowIntensity}), 0 0 ${size * 5 * glowIntensity}px rgba(192, 24, 107, ${0.2 * glowIntensity})`
      })

      requestAnimationFrame(animate)
    }

    animate()

    // Cleanup
    return () => {
      petals.forEach((p) => p.element.remove())
    }
  }, [])

  return <div ref={containerRef} className="fixed inset-0 pointer-events-none z-50" />
}
