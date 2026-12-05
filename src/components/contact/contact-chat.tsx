"use client"

import { Fragment } from "react"

import { ChatComposer } from "@/components/contact/chat-composer"
import { ChatMessageItem } from "@/components/contact/chat-message-item"
import { Container } from "@/components/layout/container"
import { Button } from "@/components/ui/button"
import { useContactChat } from "@/hooks/use-contact-chat"
import { useSendEnquiry } from "@/hooks/use-send-enquiry"
import { contactEmail, contactEmailHref } from "@/lib/contact"
import {
  buildContactEmailHref,
  completionMessage,
  contactChatIntro,
  sendFailedMessage,
  sentMessage,
  skippedAnswerText,
} from "@/lib/contact-chat"
import { cn } from "@/lib/utils"

export function ContactChat() {
  const { status: sendStatus, failureReason, send } = useSendEnquiry()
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
  } = useContactChat(sendStatus)

  const isEditing = editingStepId !== null
  const isSent = sendStatus === "sent"
  const isSending = sendStatus === "sending"
  const canSend = isComplete && !isEditing && !isSent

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
                  onEdit={isSent || isSending ? undefined : () => startEditing(step.id)}
                />
              </Fragment>
            ))}
            {currentStep && <ChatMessageItem author="david" text={currentStep.question} />}
            {isComplete && <ChatMessageItem author="david" text={completionMessage} />}
            {sendStatus === "failed" && (
              <ChatMessageItem author="david" text={`${sendFailedMessage} (${failureReason})`} />
            )}
            {isSent && <ChatMessageItem author="david" text={sentMessage} />}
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
            {canSend && (
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <Button
                  type="button"
                  disabled={isSending}
                  onClick={() => send(answers)}
                  className="h-10 rounded-xl bg-brand px-4 text-white hover:bg-brand-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
                >
                  {isSending ? "Sending" : "Send to David"}
                </Button>
                {sendStatus === "failed" && (
                  <Button
                    asChild
                    variant="outline"
                    className="h-10 rounded-xl border-line bg-transparent px-4 text-content-secondary hover:bg-transparent hover:text-content-primary dark:bg-transparent"
                  >
                    <a href={buildContactEmailHref(answers)}>Send from my email app</a>
                  </Button>
                )}
              </div>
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
