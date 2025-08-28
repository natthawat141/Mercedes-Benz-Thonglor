'use client'

import { useState, useEffect } from 'react'

interface AnimatedCounterProps {
  targetValue: number
  duration?: number
  prefix?: string
  suffix?: string
  className?: string
}

export default function AnimatedCounter({ 
  targetValue, 
  duration = 2000, 
  prefix = '', 
  suffix = '',
  className = ''
}: AnimatedCounterProps) {
  const [currentValue, setCurrentValue] = useState(0)

  useEffect(() => {
    const increment = targetValue / (duration / 50)
    const timer = setInterval(() => {
      setCurrentValue(prev => {
        if (prev >= targetValue) {
          clearInterval(timer)
          return targetValue
        }
        return Math.min(prev + increment, targetValue)
      })
    }, 50)

    return () => clearInterval(timer)
  }, [targetValue, duration])

  return (
    <span className={className}>
      {prefix}{Math.floor(currentValue)}{suffix}
    </span>
  )
}