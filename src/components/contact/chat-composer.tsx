"use client"

import { useState } from "react"
import type { FormEvent, KeyboardEvent } from "react"
import { ArrowUp } from "lucide-react"

import { Button } from "@/components/ui/button"

type ChatComposerProps = {
  isDisabled: boolean
  onSend: (text: string) => void
}

export function ChatComposer({ isDisabled, onSend }: ChatComposerProps) {
  const [draft, setDraft] = useState("")
  const canSend = draft.trim() !== "" && !isDisabled

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!canSend) {
      return
    }

    onSend(draft)
    setDraft("")
  }

  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    const isPlainEnter = event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing

    if (isPlainEnter) {
      event.preventDefault()
      event.currentTarget.form?.requestSubmit()
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex items-end gap-2 rounded-2xl border border-line bg-surface-1 p-2 transition-colors duration-200 focus-within:border-brand motion-reduce:transition-none"
    >
      <label htmlFor="contact-chat-message" className="sr-only">
        Your message
      </label>
      <textarea
        id="contact-chat-message"
        rows={1}
        value={draft}
        onChange={(event) => setDraft(event.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Ask anything"
        className="field-sizing-content max-h-48 min-h-10 flex-1 resize-none bg-transparent px-2 py-2 text-base leading-6 text-content-primary outline-none placeholder:text-content-muted"
      />
      <Button
        type="submit"
        size="icon"
        aria-label="Send message"
        disabled={!canSend}
        className="size-10 rounded-xl bg-brand text-white hover:bg-brand-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
      >
        <ArrowUp className="size-5" strokeWidth={2} aria-hidden="true" />
      </Button>
    </form>
  )
}
