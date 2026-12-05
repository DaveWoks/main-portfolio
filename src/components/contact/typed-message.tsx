"use client"

import { ChatMessageItem } from "@/components/contact/chat-message-item"
import { useTypewriter } from "@/hooks/use-typewriter"
import { cn } from "@/lib/utils"

type TypedMessageProps = {
  text: string
  onDone: () => void
}

const dotDelays = ["delay-0", "delay-150", "delay-300"]

export function TypedMessage({ text, onDone }: TypedMessageProps) {
  const { isShowingIndicator, visibleText } = useTypewriter(text, onDone)

  if (isShowingIndicator) {
    return (
      <ChatMessageItem author="david">
        <span className="flex items-center gap-2 text-base text-content-muted">
          typing
          <span className="flex gap-1" aria-hidden="true">
            {dotDelays.map((delayClassName) => (
              <span
                key={delayClassName}
                className={cn("size-1.5 animate-pulse rounded-full bg-content-muted motion-reduce:animate-none", delayClassName)}
              />
            ))}
          </span>
        </span>
      </ChatMessageItem>
    )
  }

  return (
    <ChatMessageItem author="david">
      <span aria-hidden="true">{visibleText}</span>
      <span className="sr-only">{text}</span>
    </ChatMessageItem>
  )
}
