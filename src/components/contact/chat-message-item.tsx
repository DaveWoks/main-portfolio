import type { ChatMessage } from "@/lib/contact-chat"
import { cn } from "@/lib/utils"

type ChatMessageItemProps = {
  message: ChatMessage
}

export function ChatMessageItem({ message }: ChatMessageItemProps) {
  const isVisitor = message.author === "visitor"

  return (
    <li
      className={cn(
        "flex animate-in flex-col gap-2 duration-300 fade-in slide-in-from-bottom-2 motion-reduce:animate-none",
        isVisitor && "items-end"
      )}
    >
      <p className="text-sm font-medium text-content-muted">{isVisitor ? "You" : "David"}</p>
      <p
        className={cn(
          "max-w-[85%] whitespace-pre-wrap text-base leading-7 sm:text-lg sm:leading-8",
          isVisitor && "rounded-xl bg-surface-2 px-4 py-3 text-content-primary",
          !isVisitor && "text-content-secondary"
        )}
      >
        {message.text}
      </p>
    </li>
  )
}
