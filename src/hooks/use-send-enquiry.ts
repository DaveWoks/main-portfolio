"use client"

import { useState } from "react"

import { sendEnquiry } from "@/app/contact/actions"
import type { ContactAnswers } from "@/lib/contact-chat"

export type SendStatus = "idle" | "sending" | "sent" | "failed"

export function useSendEnquiry() {
  const [status, setStatus] = useState<SendStatus>("idle")
  const [failureReason, setFailureReason] = useState<string | null>(null)

  async function send(answers: ContactAnswers) {
    setStatus("sending")
    setFailureReason(null)

    try {
      const result = await sendEnquiry(answers)

      if (result.isSent) {
        setStatus("sent")
        window.scrollTo({ top: 0 })
        return
      }

      setFailureReason(result.reason)
    } catch {
      setFailureReason("The connection dropped before the message was sent.")
    }

    setStatus("failed")
  }

  return { status, failureReason, send }
}
