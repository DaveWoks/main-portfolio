"use client"

import { useEffect, useRef, useState } from "react"

const copiedMessageDuration = 2000

export function useShareLink() {
  const [isCopied, setIsCopied] = useState(false)
  const resetTimer = useRef<number | undefined>(undefined)

  useEffect(() => {
    return () => window.clearTimeout(resetTimer.current)
  }, [])

  async function shareLink() {
    const pageUrl = window.location.href

    if (navigator.share) {
      try {
        await navigator.share({ title: document.title, url: pageUrl })
        return
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") {
          return
        }
      }
    }

    try {
      await navigator.clipboard.writeText(pageUrl)
    } catch {
      return
    }

    setIsCopied(true)
    window.clearTimeout(resetTimer.current)
    resetTimer.current = window.setTimeout(() => setIsCopied(false), copiedMessageDuration)
  }

  return { isCopied, shareLink }
}
