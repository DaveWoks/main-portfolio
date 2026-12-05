import { Pencil } from "lucide-react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type ChatAuthor = "visitor" | "david"

type ChatMessageItemProps = {
  author: ChatAuthor
  text: string
  editLabel?: string
  isBeingEdited?: boolean
  onEdit?: () => void
}

export function ChatMessageItem({
  author,
  text,
  editLabel,
  isBeingEdited = false,
  onEdit,
}: ChatMessageItemProps) {
  const isVisitor = author === "visitor"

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
          "max-w-[85%] whitespace-pre-wrap break-words text-base leading-7 sm:text-lg sm:leading-8",
          isVisitor && "rounded-xl border border-transparent bg-surface-2 px-4 py-3 text-content-primary",
          isBeingEdited && "border-brand",
          !isVisitor && "text-content-secondary"
        )}
      >
        {text}
      </p>
      {onEdit && (
        <Button
          type="button"
          variant="ghost"
          onClick={onEdit}
          aria-label={`Edit ${editLabel}`}
          className="h-10 gap-2 rounded-xl px-3 text-sm text-content-muted hover:bg-surface-1 hover:text-content-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand dark:hover:bg-surface-1"
        >
          <Pencil className="size-3.5" aria-hidden="true" />
          Edit
        </Button>
      )}
    </li>
  )
}
