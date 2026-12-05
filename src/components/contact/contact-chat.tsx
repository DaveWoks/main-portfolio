"use client"

import { Fragment } from "react"

import { ChatComposer } from "@/components/contact/chat-composer"
import { ChatMessageItem } from "@/components/contact/chat-message-item"
import { ReviewForm } from "@/components/contact/review-form"
import { ThankYou } from "@/components/contact/thank-you"
import { TypedMessage } from "@/components/contact/typed-message"
import { Container } from "@/components/layout/container"
import { Button } from "@/components/ui/button"
import { useContactChat } from "@/hooks/use-contact-chat"
import { useSendEnquiry } from "@/hooks/use-send-enquiry"
import { contactEmail, contactEmailHref } from "@/lib/contact"
import {
  buildContactEmailHref,
  contactChatIntro,
  reviewNoLabel,
  reviewQuestion,
  reviewYesLabel,
  sendFailedMessage,
  skippedAnswerText,
} from "@/lib/contact-chat"
import type { ContactAnswers } from "@/lib/contact-chat"
import { cn } from "@/lib/utils"

const primaryButtonClassName =
  "h-10 rounded-xl bg-brand px-4 text-white hover:bg-brand-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"

const outlineButtonClassName =
  "h-10 rounded-xl border-line bg-transparent px-4 text-content-secondary hover:bg-transparent hover:text-content-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand dark:bg-transparent"

export function ContactChat() {
  const { status: sendStatus, failureReason, send } = useSendEnquiry()
  const {
    answers,
    answerTimes,
    reviewOpenedAt,
    answeredSteps,
    currentStep,
    activeStep,
    editingStepId,
    hasStarted,
    isComplete,
    isReviewing,
    isLatestPromptRevealed,
    threadEnd,
    saveAnswer,
    replaceAnswers,
    startEditing,
    cancelEditing,
    openReview,
    markLatestPromptRevealed,
  } = useContactChat(sendStatus)

  const isEditing = editingStepId !== null
  const isSending = sendStatus === "sending"
  const hasFailed = sendStatus === "failed"
  const canEditInChat = !isReviewing && !isSending
  const isAskingToReview = isComplete && !isEditing && !isReviewing && isLatestPromptRevealed
  const canShowComposer = isEditing || isLatestPromptRevealed
  const failureMessage = hasFailed ? `${sendFailedMessage} (${failureReason})` : null

  function saveReviewAndSend(reviewedAnswers: ContactAnswers) {
    replaceAnswers(reviewedAnswers)
    send(reviewedAnswers)
  }

  if (sendStatus === "sent") {
    return (
      <section aria-labelledby="contact-chat-heading" className="py-20 sm:py-24 lg:py-32">
        <Container>
          <h1 id="contact-chat-heading" className="sr-only">
            {contactChatIntro.headline}
          </h1>
          <ThankYou visitorName={answers.fullName} visitorEmail={answers.email} />
        </Container>
      </section>
    )
  }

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
              className="mt-6 text-4xl font-semibold tracking-tight text-content-primary sm:text-5xl lg:text-6xl"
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
                <ChatMessageItem author="david">{step.question}</ChatMessageItem>
                <ChatMessageItem
                  author="visitor"
                  sentAt={answerTimes[step.id]}
                  editLabel={step.label}
                  isBeingEdited={step.id === editingStepId}
                  onEdit={canEditInChat ? () => startEditing(step.id) : undefined}
                >
                  {answers[step.id] || skippedAnswerText}
                </ChatMessageItem>
              </Fragment>
            ))}
            {currentStep && isLatestPromptRevealed && (
              <ChatMessageItem author="david">{currentStep.question}</ChatMessageItem>
            )}
            {currentStep && !isLatestPromptRevealed && (
              <TypedMessage key={currentStep.id} text={currentStep.question} onDone={markLatestPromptRevealed} />
            )}
            {isComplete && isLatestPromptRevealed && <ChatMessageItem author="david">{reviewQuestion}</ChatMessageItem>}
            {isComplete && !isLatestPromptRevealed && (
              <TypedMessage key="review" text={reviewQuestion} onDone={markLatestPromptRevealed} />
            )}
            {isReviewing && reviewOpenedAt && (
              <ChatMessageItem author="visitor" sentAt={reviewOpenedAt}>
                {reviewYesLabel}
              </ChatMessageItem>
            )}
            {failureMessage && !isReviewing && <ChatMessageItem author="david">{failureMessage}</ChatMessageItem>}
          </ol>

          {isReviewing && (
            <ReviewForm
              initialAnswers={answers}
              isSending={isSending}
              failureMessage={failureMessage}
              onSubmit={saveReviewAndSend}
            />
          )}

          <div className={cn("flex flex-col gap-3 bg-page pt-2", !isReviewing && "sticky bottom-0 pb-24")}>
            {activeStep && canShowComposer && (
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
            {isAskingToReview && (
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button type="button" variant="outline" onClick={openReview} className={outlineButtonClassName}>
                  {reviewYesLabel}
                </Button>
                <Button
                  type="button"
                  disabled={isSending}
                  onClick={() => send(answers)}
                  className={primaryButtonClassName}
                >
                  {isSending ? "Sending" : reviewNoLabel}
                </Button>
              </div>
            )}
            {hasFailed && (
              <Button asChild variant="outline" className={cn(outlineButtonClassName, "self-start")}>
                <a href={buildContactEmailHref(answers)}>Send from my email app</a>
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
