"use client"

import { useEffect, useRef, useState } from "react"

import { contactSteps } from "@/lib/contact-chat"
import type { ContactAnswers } from "@/lib/contact-chat"

export function useContactChat() {
  const [answers, setAnswers] = useState<ContactAnswers>({})
  const [currentStepIndex, setCurrentStepIndex] = useState(0)
  const [editingStepId, setEditingStepId] = useState<string | null>(null)
  const threadEnd = useRef<HTMLDivElement>(null)

  const hasStarted = currentStepIndex > 0
  const isComplete = currentStepIndex >= contactSteps.length
  const answeredSteps = contactSteps.slice(0, currentStepIndex)
  const editingStep = contactSteps.find((step) => step.id === editingStepId)
  const currentStep = contactSteps.at(currentStepIndex)
  const activeStep = editingStep ?? currentStep

  useEffect(() => {
    if (!hasStarted || editingStepId !== null) {
      return
    }

    threadEnd.current?.scrollIntoView({ block: "end" })
  }, [currentStepIndex, hasStarted, editingStepId])

  function saveAnswer(answer: string) {
    if (!activeStep) {
      return
    }

    setAnswers((currentAnswers) => ({ ...currentAnswers, [activeStep.id]: answer }))

    if (editingStep) {
      setEditingStepId(null)
      return
    }

    setCurrentStepIndex((index) => index + 1)
  }

  function startEditing(stepId: string) {
    setEditingStepId(stepId)
  }

  function cancelEditing() {
    setEditingStepId(null)
  }

  return {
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
  }
}
