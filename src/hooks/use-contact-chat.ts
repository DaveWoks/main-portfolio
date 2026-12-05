"use client"

import { useEffect, useRef, useState } from "react"

import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion"
import type { SendStatus } from "@/hooks/use-send-enquiry"
import { contactSteps, getVisibleSteps } from "@/lib/contact-chat"
import type { ContactAnswers } from "@/lib/contact-chat"

const reviewPromptKey = "review"

function formatCurrentTime() {
  return new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })
}

// David's newest prompt types itself out once; the first question is already there when the page loads.
// The thread scrolls to its end whenever the conversation moves forward or the send status changes.
// While the review form is open the page stays put, so the form is read from its top.
export function useContactChat(sendStatus: SendStatus) {
  const [answers, setAnswers] = useState<ContactAnswers>({})
  const [editingStepId, setEditingStepId] = useState<string | null>(null)
  const [isReviewing, setIsReviewing] = useState(false)
  const [answerTimes, setAnswerTimes] = useState<ContactAnswers>({})
  const [reviewOpenedAt, setReviewOpenedAt] = useState<string | null>(null)
  const [revealedPromptKeys, setRevealedPromptKeys] = useState([contactSteps[0].id])
  const prefersReducedMotion = usePrefersReducedMotion()
  const threadEnd = useRef<HTMLDivElement>(null)

  const visibleSteps = getVisibleSteps(answers)
  const firstUnansweredIndex = visibleSteps.findIndex((step) => answers[step.id] === undefined)
  const isComplete = firstUnansweredIndex === -1
  const answeredSteps = isComplete ? visibleSteps : visibleSteps.slice(0, firstUnansweredIndex)
  const currentStep = isComplete ? undefined : visibleSteps[firstUnansweredIndex]
  const editingStep = visibleSteps.find((step) => step.id === editingStepId)
  const activeStep = editingStep ?? currentStep
  const hasStarted = answeredSteps.length > 0
  const latestPromptKey = isComplete ? reviewPromptKey : currentStep?.id
  const isLatestPromptRevealed =
    prefersReducedMotion || latestPromptKey === undefined || revealedPromptKeys.includes(latestPromptKey)

  useEffect(() => {
    if (!hasStarted || editingStepId !== null || isReviewing) {
      return
    }

    threadEnd.current?.scrollIntoView({ block: "end" })
  }, [answeredSteps.length, hasStarted, editingStepId, isReviewing, isLatestPromptRevealed, sendStatus])

  function saveAnswer(answer: string) {
    if (!activeStep) {
      return
    }

    setAnswers((currentAnswers) => ({ ...currentAnswers, [activeStep.id]: answer }))
    setAnswerTimes((currentTimes) => ({ ...currentTimes, [activeStep.id]: formatCurrentTime() }))
    setEditingStepId(null)
  }

  function replaceAnswers(reviewedAnswers: ContactAnswers) {
    setAnswers(reviewedAnswers)
  }

  function startEditing(stepId: string) {
    setEditingStepId(stepId)
  }

  function cancelEditing() {
    setEditingStepId(null)
  }

  function openReview() {
    setEditingStepId(null)
    setIsReviewing(true)
    setReviewOpenedAt(formatCurrentTime())
  }

  function markLatestPromptRevealed() {
    if (latestPromptKey === undefined) {
      return
    }

    setRevealedPromptKeys((currentKeys) => [...currentKeys, latestPromptKey])
  }

  return {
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
  }
}
