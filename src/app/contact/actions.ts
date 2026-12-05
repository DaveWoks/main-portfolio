"use server"

import { contactEmail } from "@/lib/contact"
import { buildEnquirySubject, buildEnquiryText, contactSteps, findAnswerErrors } from "@/lib/contact-chat"
import type { ContactAnswers } from "@/lib/contact-chat"

export type SendEnquiryResult = { isSent: true } | { isSent: false; reason: string }

const resendEndpoint = "https://api.resend.com/emails"
const defaultSender = "Portfolio enquiry <onboarding@resend.dev>"

function pickKnownAnswers(answers: ContactAnswers) {
  const knownAnswers: ContactAnswers = {}

  for (const step of contactSteps) {
    const answer = answers[step.id]
    knownAnswers[step.id] = typeof answer === "string" ? answer.trim() : ""
  }

  return knownAnswers
}

export async function sendEnquiry(answers: ContactAnswers): Promise<SendEnquiryResult> {
  const apiKey = process.env.RESEND_API_KEY

  if (!apiKey) {
    console.error("RESEND_API_KEY is not set, so the contact enquiry was not sent.")
    return { isSent: false, reason: "Email sending is not set up yet." }
  }

  const cleanAnswers = pickKnownAnswers(answers)
  const answerErrors = findAnswerErrors(cleanAnswers)

  if (Object.keys(answerErrors).length > 0) {
    return { isSent: false, reason: "Some answers need checking." }
  }

  const request = {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM_EMAIL ?? defaultSender,
      to: contactEmail,
      reply_to: cleanAnswers.email,
      subject: buildEnquirySubject(cleanAnswers),
      text: buildEnquiryText(cleanAnswers),
    }),
  }

  let response: Response

  try {
    response = await fetch(resendEndpoint, request)
  } catch (error) {
    console.error("Could not reach Resend to send the contact enquiry.", error)
    return { isSent: false, reason: "The email service could not be reached." }
  }

  if (!response.ok) {
    console.error("Resend rejected the contact enquiry.", response.status, await response.text())
    return { isSent: false, reason: "The email service did not accept the message." }
  }

  return { isSent: true }
}
