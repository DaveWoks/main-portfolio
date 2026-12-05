"use client"

import { useEffect, useRef, useState } from "react"

const typingIndicatorDuration = 2000
const characterDelay = 30

// Shows a "typing" pause, then reveals the text one character at a time, then calls onDone once.
export function useTypewriter(text: string, onDone: () => void) {
  const [isShowingIndicator, setIsShowingIndicator] = useState(true)
  const [visibleLength, setVisibleLength] = useState(0)
  const latestOnDone = useRef(onDone)

  useEffect(() => {
    latestOnDone.current = onDone
  }, [onDone])

  useEffect(() => {
    let characterTimer: number | undefined
    let typedLength = 0

    const indicatorTimer = window.setTimeout(() => {
      setIsShowingIndicator(false)

      characterTimer = window.setInterval(() => {
        typedLength += 1
        setVisibleLength(typedLength)

        if (typedLength >= text.length) {
          window.clearInterval(characterTimer)
          latestOnDone.current()
        }
      }, characterDelay)
    }, typingIndicatorDuration)

    return () => {
      window.clearTimeout(indicatorTimer)
      window.clearInterval(characterTimer)
    }
  }, [text])

  return {
    isShowingIndicator,
    visibleText: text.slice(0, visibleLength),
  }
}
