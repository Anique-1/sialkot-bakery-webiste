"use client"

import { useEffect, useState } from "react"

export function FloatingElements() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Floating bakery items */}
      <div className="absolute top-20 left-10 float-animation opacity-20">
        <div className="text-6xl">🥐</div>
      </div>
      <div className="absolute top-40 right-20 float-animation opacity-15" style={{ animationDelay: "2s" }}>
        <div className="text-5xl">🍞</div>
      </div>
      <div className="absolute top-60 left-1/4 float-animation opacity-10" style={{ animationDelay: "4s" }}>
        <div className="text-4xl">🌾</div>
      </div>
      <div className="absolute bottom-40 right-10 float-animation opacity-20" style={{ animationDelay: "1s" }}>
        <div className="text-5xl">🧁</div>
      </div>
      <div className="absolute bottom-20 left-1/3 float-animation opacity-15" style={{ animationDelay: "3s" }}>
        <div className="text-6xl">🥖</div>
      </div>

      {/* Sparkle effects */}
      <div className="absolute top-32 right-1/4 sparkle-animation opacity-30">
        <div className="w-2 h-2 bg-primary rounded-full"></div>
      </div>
      <div className="absolute bottom-32 left-1/2 sparkle-animation opacity-40" style={{ animationDelay: "1.5s" }}>
        <div className="w-3 h-3 bg-primary rounded-full"></div>
      </div>
      <div className="absolute top-1/2 right-12 sparkle-animation opacity-25" style={{ animationDelay: "2.5s" }}>
        <div className="w-2 h-2 bg-primary rounded-full"></div>
      </div>
    </div>
  )
}
