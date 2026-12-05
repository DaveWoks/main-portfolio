"use client"

import { useState } from "react"
import type { FormEvent } from "react"

import { BudgetField } from "@/components/contact/budget-field"
import { ChoiceChips } from "@/components/contact/choice-chips"
import { Button } from "@/components/ui/button"
import { findAnswerErrors, getVisibleSteps, maxAnswerLength } from "@/lib/contact-chat"
import type { ContactAnswers, ContactStep } from "@/lib/contact-chat"

type ReviewFormProps = {
  initialAnswers: ContactAnswers
  isSending: boolean
  failureMessage: string | null
  onSubmit: (answers: ContactAnswers) => void
}

const textFieldClassName =
  "w-full rounded-xl border border-line bg-surface-1 px-4 py-2 text-base leading-6 text-content-primary outline-none transition-colors duration-200 placeholder:text-content-muted focus:border-brand motion-reduce:transition-none"

export function ReviewForm({ initialAnswers, isSending, failureMessage, onSubmit }: ReviewFormProps) {
  const [draftAnswers, setDraftAnswers] = useState<ContactAnswers>(initialAnswers)
  const [errors, setErrors] = useState<ContactAnswers>({})

  function updateAnswer(stepId: string, answer: string) {
    setDraftAnswers((currentAnswers) => ({ ...currentAnswers, [stepId]: answer }))
    setErrors((currentErrors) => ({ ...currentErrors, [stepId]: "" }))
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const trimmedAnswers: ContactAnswers = {}

    for (const [stepId, answer] of Object.entries(draftAnswers)) {
      trimmedAnswers[stepId] = answer.trim()
    }

    const answerErrors = findAnswerErrors(trimmedAnswers)
    setErrors(answerErrors)

    if (Object.keys(answerErrors).length > 0) {
      return
    }

    onSubmit(trimmedAnswers)
  }

  function renderField(step: ContactStep, fieldId: string, hasError: boolean, errorId: string) {
    const answer = draftAnswers[step.id] ?? ""

    if (step.choices) {
      return (
        <ChoiceChips
          label={step.label}
          choices={step.choices}
          selectedChoice={answer}
          shouldFocusFirst={false}
          onSelect={(choice) => updateAnswer(step.id, choice)}
        />
      )
    }

    if (step.inputKind === "budget") {
      return (
        <BudgetField
          amountId={fieldId}
          value={answer}
          placeholder={step.placeholder}
          hasError={hasError}
          errorId={errorId}
          shouldFocus={false}
          className="rounded-xl border border-line bg-surface-1 p-1 focus-within:border-brand"
          onChange={(value) => updateAnswer(step.id, value)}
        />
      )
    }

    if (step.inputKind === "longText") {
      return (
        <textarea
          id={fieldId}
          rows={4}
          maxLength={maxAnswerLength}
          value={answer}
          aria-invalid={hasError}
          aria-describedby={hasError ? errorId : undefined}
          onChange={(event) => updateAnswer(step.id, event.target.value)}
          placeholder={step.placeholder}
          className={textFieldClassName}
        />
      )
    }

    return (
      <input
        id={fieldId}
        type={step.inputKind}
        maxLength={maxAnswerLength}
        value={answer}
        autoComplete={step.autoComplete}
        aria-invalid={hasError}
        aria-describedby={hasError ? errorId : undefined}
        onChange={(event) => updateAnswer(step.id, event.target.value)}
        placeholder={step.placeholder}
        className={textFieldClassName}
      />
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-label="Review your answers"
      className="flex animate-in flex-col gap-8 rounded-2xl border border-line bg-surface-1/40 p-6 duration-300 fade-in slide-in-from-bottom-2 motion-reduce:animate-none sm:p-8"
    >
      <h2 className="text-2xl font-semibold tracking-tight text-content-primary sm:text-3xl">
        Your answers
      </h2>

      {getVisibleSteps(draftAnswers).map((step) => {
        const fieldId = `review-${step.id}`
        const errorId = `review-${step.id}-error`
        const errorMessage = errors[step.id]
        const hasError = Boolean(errorMessage)

        return (
          <div key={step.id} className="flex flex-col gap-3">
            <label htmlFor={fieldId} className="text-sm font-medium text-content-secondary">
              {step.label}
              {step.isOptional && <span className="text-content-muted"> (optional)</span>}
            </label>
            {renderField(step, fieldId, hasError, errorId)}
            {hasError && (
              <p id={errorId} role="alert" className="text-sm text-content-primary">
                {errorMessage}
              </p>
            )}
          </div>
        )
      })}

      {failureMessage && (
        <p role="alert" className="text-base leading-7 text-content-primary">
          {failureMessage}
        </p>
      )}

      <Button
        type="submit"
        disabled={isSending}
        className="h-10 self-start rounded-xl bg-brand px-4 text-white hover:bg-brand-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
      >
        {isSending ? "Sending" : "Save and send"}
      </Button>
    </form>
  )
}
