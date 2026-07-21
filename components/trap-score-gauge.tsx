"use client"

import { useEffect, useState } from "react"

function scoreColor(score: number): string {
  if (score >= 75) return "var(--critical)"
  if (score >= 50) return "var(--warning)"
  if (score >= 25) return "var(--caution)"
  return "var(--success)"
}

function scoreLabel(score: number): string {
  if (score >= 75) return "Heavily one-sided"
  if (score >= 50) return "Risky"
  if (score >= 25) return "Some concerns"
  return "Fair document"
}

export function TrapScoreGauge({ score }: { score: number }) {
  const [animated, setAnimated] = useState(0)

  useEffect(() => {
    const raf = requestAnimationFrame(() => setAnimated(score))
    return () => cancelAnimationFrame(raf)
  }, [score])

  const radius = 84
  const circumference = Math.PI * radius // half circle
  const progress = (animated / 100) * circumference
  const color = scoreColor(score)

  return (
    <div className="flex flex-col items-center">
      <svg
        width="220"
        height="128"
        viewBox="0 0 220 128"
        role="img"
        aria-label={`Trap Score: ${score} out of 100 — ${scoreLabel(score)}`}
      >
        <path
          d="M 26 118 A 84 84 0 0 1 194 118"
          fill="none"
          stroke="var(--muted)"
          strokeWidth="14"
          strokeLinecap="round"
        />
        <path
          d="M 26 118 A 84 84 0 0 1 194 118"
          fill="none"
          stroke={color}
          strokeWidth="14"
          strokeLinecap="round"
          strokeDasharray={`${progress} ${circumference}`}
          style={{ transition: "stroke-dasharray 1.2s cubic-bezier(0.22, 1, 0.36, 1)" }}
        />
        <text
          x="110"
          y="100"
          textAnchor="middle"
          fill="var(--foreground)"
          className="font-mono"
          fontSize="44"
          fontWeight="700"
        >
          {score}
        </text>
        <text
          x="110"
          y="122"
          textAnchor="middle"
          fill="var(--muted-foreground)"
          fontSize="12"
          className="font-mono"
        >
          / 100
        </text>
      </svg>
      <p className="font-mono text-sm font-semibold uppercase tracking-widest" style={{ color }}>
        {scoreLabel(score)}
      </p>
    </div>
  )
}
