"use client"

import { Fragment } from "react"

import { ChatComposer } from "@/components/contact/chat-composer"
import { ChatMessageItem } from "@/components/contact/chat-message-item"
import { Container } from "@/components/layout/container"
import { Button } from "@/components/ui/button"
import { useContactChat } from "@/hooks/use-contact-chat"
import { contactEmail, contactEmailHref } from "@/lib/contact"
import {
  buildContactEmailHref,
  completionMessage,
  contactChatIntro,
  skippedAnswerText,
} from "@/lib/contact-chat"
import { cn } from "@/lib/utils"

export function ContactChat() {
  const {
    answers,
    answeredSteps,
    currentStep,
    activeStep,
    editingStepId,
    hasStarted,
    isComplete,
    threadEnd,
    saveAnswer,
    startEditing,
    cancelEditing,
  } = useContactChat()

  const isEditing = editingStepId !== null

  return (
    <section aria-labelledby="contact-chat-heading" className="py-20 sm:py-24 lg:py-32">
      <Container>
        <div className="mx-auto flex max-w-3xl flex-col gap-8">
          <header className={cn("text-center", hasStarted && "sr-only")}>
            <p className="text-sm font-medium uppercase tracking-[0.24em] text-content-muted">
              {contactChatIntro.eyebrow}
            </p>
            <h1
              id="contact-chat-heading"
              className="mt-6 text-4xl font-semibold tracking-tight text-content-primary sm:text-5xl"
            >
              {contactChatIntro.headline}
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-content-secondary">
              {contactChatIntro.supportingText}
            </p>
          </header>

          <ol aria-label="Conversation" aria-live="polite" className="flex flex-col gap-8">
            {answeredSteps.map((step) => (
              <Fragment key={step.id}>
                <ChatMessageItem author="david" text={step.question} />
                <ChatMessageItem
                  author="visitor"
                  text={answers[step.id] || skippedAnswerText}
                  editLabel={step.label}
                  isBeingEdited={step.id === editingStepId}
                  onEdit={() => startEditing(step.id)}
                />
              </Fragment>
            ))}
            {currentStep && <ChatMessageItem author="david" text={currentStep.question} />}
            {isComplete && <ChatMessageItem author="david" text={completionMessage} />}
          </ol>

          <div className="sticky bottom-0 flex flex-col gap-3 bg-page pt-2 pb-24">
            {activeStep && (
              <ChatComposer
                key={`${activeStep.id}-${isEditing}`}
                step={activeStep}
                initialValue={answers[activeStep.id] ?? ""}
                shouldFocus={hasStarted || isEditing}
                isEditing={isEditing}
                onSave={saveAnswer}
                onCancelEdit={cancelEditing}
              />
            )}
            {isComplete && !isEditing && (
              <Button
                asChild
                className="h-10 self-start rounded-xl bg-brand px-4 text-white hover:bg-brand-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
              >
                <a href={buildContactEmailHref(answers)}>Send to David</a>
              </Button>
            )}
            <p className="text-sm text-content-muted">
              Prefer email?{" "}
              <a
                href={contactEmailHref}
                className="break-all rounded-sm text-content-secondary underline-offset-4 transition-colors duration-200 hover:text-content-primary hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand motion-reduce:transition-none"
              >
                {contactEmail}
              </a>
            </p>
          </div>

          {hasStarted && <div ref={threadEnd} aria-hidden="true" className="scroll-mb-24" />}
        </div>
      </Container>
    </section>
  )
}
