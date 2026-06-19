"use client"

import type React from "react"
import { useCallback, useEffect, useRef, useState } from "react"
import confetti from "canvas-confetti"

// ============================================================================
// 🎞️  ADD YOUR OWN MEME GIFS HERE
// ----------------------------------------------------------------------------
// Replace the placeholder image paths below with your own GIF links.
// 1. Go to Tenor or Giphy and find the meme you want.
// 2. Right-click the GIF -> "Copy Image Address".
// 3. Paste the URL between the quotes below.
// ============================================================================

// Gru "Would you like to..." meme shown on the main screen
const SAD_MEME_URL = "/gru-meme.gif"

// Iconic Om Shanti Om SRK meme shown on the success screen
const CELEBRATE_URL = "/srk-oso.gif"

// ============================================================================

type FloatingEmoji = {
  id: number
  x: number
  y: number
}

export function DateProposal() {
  const [accepted, setAccepted] = useState(false)
  const [noPos, setNoPos] = useState<{ x: number; y: number } | null>(null)
  const [cryingEmojis, setCryingEmojis] = useState<FloatingEmoji[]>([])
  const emojiId = useRef(0)
  const noBtnRef = useRef<HTMLButtonElement>(null)

  // Move the "No" button to a random spot inside the viewport.
  const dodge = useCallback(() => {
    const btn = noBtnRef.current
    const btnW = btn?.offsetWidth ?? 120
    const btnH = btn?.offsetHeight ?? 56
    const padding = 16

    const maxX = window.innerWidth - btnW - padding
    const maxY = window.innerHeight - btnH - padding
    const x = Math.max(padding, Math.random() * maxX)
    const y = Math.max(padding, Math.random() * maxY)

    setNoPos({ x, y })

    // Flash a crying emoji near where the button used to be.
    const id = emojiId.current++
    setCryingEmojis((prev) => [
      ...prev,
      {
        id,
        x: Math.random() * (window.innerWidth - 60),
        y: Math.random() * (window.innerHeight - 60),
      },
    ])
    window.setTimeout(() => {
      setCryingEmojis((prev) => prev.filter((e) => e.id !== id))
    }, 1200)
  }, [])

  // The runaway handlers. touchstart makes it dodge on mobile taps too.
  const handleNoMouseEnter = () => dodge()
  const handleNoTouchStart = (e: React.TouchEvent) => {
    e.preventDefault()
    dodge()
  }
  const handleNoClick = (e: React.MouseEvent) => {
    e.preventDefault()
    dodge()
  }

  const fireConfetti = useCallback(() => {
    const end = Date.now() + 2500
    const colors = ["#ff5ca8", "#ff90c2", "#ffd1e8", "#ff3d7f", "#ffffff"]

    const frame = () => {
      confetti({
        particleCount: 4,
        angle: 60,
        spread: 70,
        origin: { x: 0 },
        colors,
      })
      confetti({
        particleCount: 4,
        angle: 120,
        spread: 70,
        origin: { x: 1 },
        colors,
      })
      if (Date.now() < end) requestAnimationFrame(frame)
    }
    frame()

    confetti({
      particleCount: 160,
      spread: 100,
      origin: { y: 0.6 },
      colors,
    })
  }, [])

  const handleYes = () => {
    setAccepted(true)
    fireConfetti()
  }

  useEffect(() => {
    if (accepted) {
      const t = window.setInterval(fireConfetti, 2800)
      return () => window.clearInterval(t)
    }
  }, [accepted, fireConfetti])

  if (accepted) {
    return (
      <main className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-rose-200 via-pink-300 to-fuchsia-300 px-6 text-center">
        {/* Celebration image */}
        <img
          src={CELEBRATE_URL || "/placeholder.svg"}
          alt="Happy celebration"
          className="srk-fall pointer-events-none absolute left-1/2 top-0 z-10 w-44 -translate-x-1/2 drop-shadow-2xl sm:w-56"
        />

        <div className="success-pop relative z-20 flex flex-col items-center gap-6">
          <h1 className="text-balance text-4xl font-extrabold leading-tight text-rose-700 drop-shadow-sm sm:text-6xl">
            {"Yayy! See you at ISKATE! "}
            <span className="inline-block">⛸️❤️</span>
          </h1>
          <p className="text-pretty text-lg font-medium text-rose-900/80 sm:text-2xl">
            {"I knew you'd say yes. Best decision ever. 🥹"}
          </p>
          <div className="rounded-2xl bg-white/70 px-6 py-4 text-base font-semibold text-rose-800 shadow-lg backdrop-blur sm:text-lg">
            {"📍 ISKATE by Roseate, Ambience Mall, Gurugram, Haryana"}
          </div>
        </div>
      </main>
    )
  }

  return (
    <main className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-pink-200 via-rose-200 to-fuchsia-200 px-6 text-center">
      {/* Floating crying emojis */}
      {cryingEmojis.map((e) => (
        <span
          key={e.id}
          className="cry-float pointer-events-none fixed z-40 text-5xl"
          style={{ left: e.x, top: e.y }}
          aria-hidden="true"
        >
          😭
        </span>
      ))}

      <div className="relative z-20 flex max-w-xl flex-col items-center gap-8">
        <h1 className="text-balance text-4xl font-extrabold leading-tight text-rose-700 drop-shadow-sm sm:text-6xl">
          {"Will you go out on a date with me?"}
        </h1>

        <p className="text-pretty text-lg font-medium text-rose-900/80 sm:text-2xl">
          {"📍 Location: ISKATE by Roseate, Ambience Mall, Gurugram, Haryana"}
        </p>

        {/* Gru "Would you like to..." meme */}
        <img
          src={SAD_MEME_URL || "/placeholder.svg"}
          alt="Gru asking 'Would you like to...' meme"
          className="w-56 rounded-2xl shadow-lg sm:w-72"
        />

        <div className="flex items-center justify-center gap-6">
          <button
            type="button"
            onClick={handleYes}
            className="rounded-full bg-green-500 px-10 py-4 text-xl font-bold text-white shadow-lg transition-transform hover:scale-110 hover:bg-green-600 active:scale-95"
          >
            Yes 💚
          </button>

          {/* The runaway No button: inline until the first dodge, then it teleports. */}
          <button
            ref={noBtnRef}
            type="button"
            onMouseEnter={handleNoMouseEnter}
            onTouchStart={handleNoTouchStart}
            onClick={handleNoClick}
            className="z-30 rounded-full bg-red-500 px-10 py-4 text-xl font-bold text-white shadow-lg transition-all duration-200 ease-out hover:bg-red-600"
            style={noPos ? { position: "fixed", left: noPos.x, top: noPos.y } : undefined}
          >
            No 💔
          </button>
        </div>
      </div>
    </main>
  )
}
