"use client"

import { useState } from "react"
import type { FormEvent, KeyboardEvent } from "react"
import { ArrowUp } from "lucide-react"

import { Button } from "@/components/ui/button"
import { maxAnswerLength, validateAnswer } from "@/lib/contact-chat"
import type { ContactStep } from "@/lib/contact-chat"
import { cn } from "@/lib/utils"

type ChatComposerProps = {
  step: ContactStep
  initialValue: string
  shouldFocus: boolean
  isEditing: boolean
  onSave: (answer: string) => void
  onCancelEdit: () => void
}

const fieldId = "contact-chat-answer"
const errorId = "contact-chat-error"

const secondaryButtonClassName =
  "h-10 rounded-xl px-3 text-sm text-content-secondary hover:bg-surface-1 hover:text-content-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand dark:hover:bg-surface-1"

export function ChatComposer({
  step,
  initialValue,
  shouldFocus,
  isEditing,
  onSave,
  onCancelEdit,
}: ChatComposerProps) {
  const [draft, setDraft] = useState(initialValue)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const hasError = errorMessage !== null

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const answer = draft.trim()
    const validationError = validateAnswer(step, answer)

    if (validationError) {
      setErrorMessage(validationError)
      return
    }

    onSave(answer)
  }

  function handleDraftChange(value: string) {
    setDraft(value)
    setErrorMessage(null)
  }

  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    const isPlainEnter = event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing

    if (isPlainEnter) {
      event.preventDefault()
      event.currentTarget.form?.requestSubmit()
    }
  }

  const fieldClassName =
    "min-h-10 flex-1 bg-transparent px-2 py-2 text-base leading-6 text-content-primary outline-none placeholder:text-content-muted"

  return (
    <div className="flex flex-col gap-3">
      {isEditing && (
        <div className="flex items-center justify-between gap-4">
          <p className="text-sm text-content-secondary">Editing {step.label.toLowerCase()}</p>
          <Button type="button" variant="ghost" onClick={onCancelEdit} className={secondaryButtonClassName}>
            Cancel
          </Button>
        </div>
      )}

      {step.choices ? (
        <ul aria-label={step.label} className="flex flex-wrap gap-2">
          {step.choices.map((choice) => (
            <li key={choice}>
              <Button
                type="button"
                variant="outline"
                autoFocus={shouldFocus && choice === step.choices?.[0]}
                aria-pressed={choice === initialValue}
                onClick={() => onSave(choice)}
                className={cn(
                  "h-10 rounded-xl border-line bg-surface-1 px-4 text-sm text-content-secondary hover:border-content-muted hover:bg-surface-2 hover:text-content-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand dark:border-line dark:bg-surface-1 dark:hover:bg-surface-2",
                  choice === initialValue && "border-brand text-content-primary dark:border-brand"
                )}
              >
                {choice}
              </Button>
            </li>
          ))}
        </ul>
      ) : (
        <form
          onSubmit={handleSubmit}
          noValidate
          className="flex items-end gap-2 rounded-2xl border border-line bg-surface-1 p-2 transition-colors duration-200 focus-within:border-brand motion-reduce:transition-none"
        >
          <label htmlFor={fieldId} className="sr-only">
            {step.label}
          </label>
          {step.inputKind === "longText" ? (
            <textarea
              id={fieldId}
              rows={3}
              maxLength={maxAnswerLength}
              value={draft}
              autoFocus={shouldFocus}
              aria-invalid={hasError}
              aria-describedby={hasError ? errorId : undefined}
              onChange={(event) => handleDraftChange(event.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={step.placeholder}
              className={cn(fieldClassName, "field-sizing-content max-h-48 resize-none")}
            />
          ) : (
            <input
              id={fieldId}
              type={step.inputKind}
              maxLength={maxAnswerLength}
              value={draft}
              autoFocus={shouldFocus}
              autoComplete={step.autoComplete}
              aria-invalid={hasError}
              aria-describedby={hasError ? errorId : undefined}
              onChange={(event) => handleDraftChange(event.target.value)}
              placeholder={step.placeholder}
              className={fieldClassName}
            />
          )}
          <Button
            type="submit"
            size="icon"
            aria-label={`Send ${step.label.toLowerCase()}`}
            disabled={draft.trim() === ""}
            className="size-10 rounded-xl bg-brand text-white hover:bg-brand-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            <ArrowUp className="size-5" strokeWidth={2} aria-hidden="true" />
          </Button>
        </form>
      )}

      {hasError && (
        <p id={errorId} role="alert" className="text-sm text-content-primary">
          {errorMessage}
        </p>
      )}

      {step.isOptional && (
        <Button
          type="button"
          variant="ghost"
          onClick={() => onSave("")}
          className={cn(secondaryButtonClassName, "self-start")}
        >
          Skip this question
        </Button>
      )}
    </div>
  )
}
