"use client"

import { useEffect, useRef, useState } from "react"

import type { SendStatus } from "@/hooks/use-send-enquiry"
import { getVisibleSteps } from "@/lib/contact-chat"
import type { ContactAnswers } from "@/lib/contact-chat"

// The thread scrolls to its end whenever the conversation moves forward or the send status changes.
// While the review form is open the page stays put, so the form is read from its top.
export function useContactChat(sendStatus: SendStatus) {
  const [answers, setAnswers] = useState<ContactAnswers>({})
  const [editingStepId, setEditingStepId] = useState<string | null>(null)
  const [isReviewing, setIsReviewing] = useState(false)
  const threadEnd = useRef<HTMLDivElement>(null)

  const visibleSteps = getVisibleSteps(answers)
  const firstUnansweredIndex = visibleSteps.findIndex((step) => answers[step.id] === undefined)
  const isComplete = firstUnansweredIndex === -1
  const answeredSteps = isComplete ? visibleSteps : visibleSteps.slice(0, firstUnansweredIndex)
  const currentStep = isComplete ? undefined : visibleSteps[firstUnansweredIndex]
  const editingStep = visibleSteps.find((step) => step.id === editingStepId)
  const activeStep = editingStep ?? currentStep
  const hasStarted = answeredSteps.length > 0

  useEffect(() => {
    if (!hasStarted || editingStepId !== null || isReviewing) {
      return
    }

    threadEnd.current?.scrollIntoView({ block: "end" })
  }, [answeredSteps.length, hasStarted, editingStepId, isReviewing, sendStatus])

  function saveAnswer(answer: string) {
    if (!activeStep) {
      return
    }

    setAnswers((currentAnswers) => ({ ...currentAnswers, [activeStep.id]: answer }))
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
  }

  return {
    answers,
    answeredSteps,
    currentStep,
    activeStep,
    editingStepId,
    hasStarted,
    isComplete,
    isReviewing,
    threadEnd,
    saveAnswer,
    replaceAnswers,
    startEditing,
    cancelEditing,
    openReview,
  }
}
