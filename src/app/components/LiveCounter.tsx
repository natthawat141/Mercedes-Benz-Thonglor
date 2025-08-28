'use client'

import { useState, useEffect } from 'react'

interface LiveCounterProps {
  initialValue: number
  maxIncrease: number
  interval: number
  prefix?: string
  suffix?: string
  className?: string
}

export default function LiveCounter({ 
  initialValue, 
  maxIncrease, 
  interval,
  prefix = '',
  suffix = '',
  className = ''
}: LiveCounterProps) {
  const [value, setValue] = useState(initialValue)

  useEffect(() => {
    const timer = setInterval(() => {
      if (Math.random() > 0.7) {
        const increase = Math.floor(Math.random() * maxIncrease) + 1
        setValue(prev => prev + increase)
      }
    }, interval)

    return () => clearInterval(timer)
  }, [maxIncrease, interval])

  return (
    <span className={className}>
      {prefix}{value}{suffix}
    </span>
  )
}