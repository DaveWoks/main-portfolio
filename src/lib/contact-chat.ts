import { contactEmail } from "@/lib/contact"

export type StepInputKind = "text" | "email" | "tel" | "longText" | "choices"

export type ContactStep = {
  id: string
  label: string
  question: string
  inputKind: StepInputKind
  isOptional: boolean
  placeholder: string
  autoComplete?: string
  choices?: string[]
}

export type ContactAnswers = Record<string, string>

export const contactChatIntro = {
  eyebrow: "Contact",
  headline: "Placeholder headline inviting visitors to start a project.",
  supportingText:
    "Placeholder line explaining that a few quick questions help David understand the project before he replies.",
}

export const contactSteps: ContactStep[] = [
  {
    id: "fullName",
    label: "Full name",
    question: "Hi, thanks for stopping by. What is your full name?",
    inputKind: "text",
    isOptional: false,
    placeholder: "Your full name",
    autoComplete: "name",
  },
  {
    id: "email",
    label: "Email",
    question: "What email address should David reply to?",
    inputKind: "email",
    isOptional: false,
    placeholder: "you@example.com",
    autoComplete: "email",
  },
  {
    id: "telephone",
    label: "Telephone",
    question: "What phone number can David reach you on? This one is optional.",
    inputKind: "tel",
    isOptional: true,
    placeholder: "+234 800 000 0000",
    autoComplete: "tel",
  },
  {
    id: "company",
    label: "Company",
    question: "Which company or team are you with? This one is optional.",
    inputKind: "text",
    isOptional: true,
    placeholder: "Company name",
    autoComplete: "organization",
  },
  {
    id: "projectType",
    label: "Project type",
    question: "What kind of project is it?",
    inputKind: "choices",
    isOptional: false,
    placeholder: "",
    choices: ["Website", "Online store", "Online advertising", "Brand identity", "Other"],
  },
  {
    id: "budget",
    label: "Estimated budget",
    question: "What is your estimated budget in US dollars?",
    inputKind: "choices",
    isOptional: false,
    placeholder: "",
    choices: [
      "2,000 to 5,000",
      "5,000 to 10,000",
      "10,000 to 20,000",
      "More than 20,000",
      "I do not know yet",
    ],
  },
  {
    id: "projectSummary",
    label: "Project in a few lines",
    question: "Last one. Describe your project in a few lines: context, goal, and deadline.",
    inputKind: "longText",
    isOptional: false,
    placeholder: "Context, goal, deadline",
  },
]

export const skippedAnswerText = "Skipped"

export const maxAnswerLength = 2000

export const completionMessage =
  "Placeholder message. Check your answers above, edit any of them, then send them to David."

export const sentMessage =
  "Placeholder thank you message confirming David has your details and will reply by email."

export const sendFailedMessage =
  "Sorry, your answers could not be sent. Please try again, or send them from your own email app."

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const telephonePattern = /^\+?[\d\s()-]{7,}$/

export function validateAnswer(step: ContactStep, answer: string) {
  if (answer === "") {
    return `Please add your ${step.label.toLowerCase()}.`
  }

  if (step.inputKind === "email" && !emailPattern.test(answer)) {
    return "Please enter a valid email address, like you@example.com."
  }

  if (step.inputKind === "tel" && !telephonePattern.test(answer)) {
    return "Please enter a valid phone number, using digits and an optional leading +."
  }

  return null
}

export function buildEnquirySubject(answers: ContactAnswers) {
  return `New project enquiry from ${answers.fullName}`
}

export function buildEnquiryText(answers: ContactAnswers) {
  const lines = contactSteps.map((step) => {
    const answer = answers[step.id] || skippedAnswerText
    return `${step.label}: ${answer}`
  })

  return lines.join("\n")
}

export function findInvalidStep(answers: ContactAnswers) {
  return contactSteps.find((step) => {
    const answer = answers[step.id] ?? ""

    if (step.isOptional && answer === "") {
      return false
    }

    if (answer.length > maxAnswerLength) {
      return true
    }

    if (step.choices && !step.choices.includes(answer)) {
      return true
    }

    return validateAnswer(step, answer) !== null
  })
}

export function buildContactEmailHref(answers: ContactAnswers) {
  const subject = encodeURIComponent(buildEnquirySubject(answers))
  const body = encodeURIComponent(buildEnquiryText(answers))

  return `mailto:${contactEmail}?subject=${subject}&body=${body}`
}
