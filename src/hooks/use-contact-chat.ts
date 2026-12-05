"use client"

import { useEffect, useRef, useState } from "react"

import { placeholderReply } from "@/lib/contact-chat"
import type { ChatAuthor, ChatMessage } from "@/lib/contact-chat"

const replyDelay = 700

function createMessage(author: ChatAuthor, text: string): ChatMessage {
  return { id: crypto.randomUUID(), author, text }
}

export function useContactChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [isReplying, setIsReplying] = useState(false)
  const replyTimer = useRef<number | undefined>(undefined)
  const threadEnd = useRef<HTMLDivElement>(null)

  useEffect(() => {
    return () => window.clearTimeout(replyTimer.current)
  }, [])

  useEffect(() => {
    if (messages.length === 0) {
      return
    }

    threadEnd.current?.scrollIntoView({ block: "end" })
  }, [messages, isReplying])

  function sendMessage(text: string) {
    const trimmedText = text.trim()

    if (trimmedText === "" || isReplying) {
      return
    }

    setMessages((currentMessages) => [...currentMessages, createMessage("visitor", trimmedText)])
    setIsReplying(true)

    replyTimer.current = window.setTimeout(() => {
      setMessages((currentMessages) => [...currentMessages, createMessage("david", placeholderReply)])
      setIsReplying(false)
    }, replyDelay)
  }

  return {
    messages,
    isReplying,
    hasStarted: messages.length > 0,
    threadEnd,
    sendMessage,
  }
}
