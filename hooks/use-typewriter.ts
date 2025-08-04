"use client"

import { useEffect, useState } from "react"

interface UseTypewriterProps {
  text: string
  speed?: number
  delay?: number
  startAnimation?: boolean
}

export function useTypewriter({ text, speed = 50, delay = 0, startAnimation = false }: UseTypewriterProps) {
  const [displayText, setDisplayText] = useState("")
  const [isComplete, setIsComplete] = useState(false)

  useEffect(() => {
    if (!startAnimation) {
      setDisplayText("")
      setIsComplete(false)
      return
    }

    const timeout = setTimeout(() => {
      let index = 0
      const timer = setInterval(() => {
        if (index < text.length) {
          setDisplayText(text.slice(0, index + 1))
          index++
        } else {
          setIsComplete(true)
          clearInterval(timer)
        }
      }, speed)

      return () => clearInterval(timer)
    }, delay)

    return () => clearTimeout(timeout)
  }, [text, speed, delay, startAnimation])

  return { displayText, isComplete }
}
