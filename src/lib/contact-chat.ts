import { contactEmail } from "@/lib/contact"

export type StepInputKind = "text" | "email" | "tel" | "longText" | "choices" | "budget"

export type ContactAnswers = Record<string, string>

export type ContactStep = {
  id: string
  label: string
  question: string
  inputKind: StepInputKind
  isOptional: boolean
  placeholder: string
  autoComplete?: string
  choices?: string[]
  isShown?: (answers: ContactAnswers) => boolean
}

export const contactChatIntro = {
  eyebrow: "Contact",
  headline: "Tell David about your project.",
  supportingText:
    "A few quick questions, one at a time. Think of it as texting, minus the awkward small talk and the three day wait for a reply. 😉 Kidding! David replies quickly.",
}

export const projectTypeOther = "Other"

export const hasBudgetYes = "Yes"
export const hasBudgetNo = "I do not know yet"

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
    choices: [
      "UI/UX design",
      "Full product development (start to finish)",
      "Website",
      "Online store",
      "Online advertising",
      "Brand identity",
      projectTypeOther,
    ],
  },
  {
    id: "projectTypeDetails",
    label: "Other project type",
    question: "Tell me a little about what you have in mind. This one is optional.",
    inputKind: "text",
    isOptional: true,
    placeholder: "For example, a mobile app",
    isShown: (answers) => answers.projectType === projectTypeOther,
  },
  {
    id: "hasBudget",
    label: "Estimated budget known",
    question: "Do you have an estimated budget?",
    inputKind: "choices",
    isOptional: false,
    placeholder: "",
    choices: [hasBudgetYes, hasBudgetNo],
  },
  {
    id: "budget",
    label: "Estimated budget",
    question: "Great. What is your estimated budget? Pick your currency and enter an amount.",
    inputKind: "budget",
    isOptional: false,
    placeholder: "5,000",
    isShown: (answers) => answers.hasBudget === hasBudgetYes,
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

export function getVisibleSteps(answers: ContactAnswers) {
  return contactSteps.filter((step) => !step.isShown || step.isShown(answers))
}

export const skippedAnswerText = "Skipped"

export const maxAnswerLength = 2000

export const reviewQuestion =
  "That is everything. Would you like to see your full answers and adjust any of them?"

export const reviewYesLabel = "Yes, Check and Edit"

export const reviewNoLabel = "No, Submit"

export const thankYouMessage = {
  eyebrow: "Message delivered",
  supportingText:
    "Thanks for checking out the portfolio. We love you for it, and your taste in designers is clearly excellent.",
  nextStep: "While you wait, have a look around the work. It does not bite.",
}

export const sendFailedMessage =
  "Sorry, your answers could not be sent. Please try again, or send them from your own email app."

export const defaultCurrency = "USD"

const currencyNames = new Intl.DisplayNames(["en"], { type: "currency" })

export const currencyOptions = Intl.supportedValuesOf("currency").map((code) => ({
  code,
  name: currencyNames.of(code) ?? code,
}))

export function parseBudget(budget: string) {
  const [currency, amount = ""] = budget.split(" ")

  if (!currency) {
    return { currency: defaultCurrency, amount: "" }
  }

  return { currency, amount }
}

export function formatBudget(currency: string, amount: string) {
  return `${currency} ${amount.trim()}`
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const telephonePattern = /^\+?[\d\s()-]{7,}$/
const amountPattern = /^\d[\d,]*(\.\d+)?$/

export function validateAnswer(step: ContactStep, answer: string) {
  if (step.inputKind === "budget") {
    const { amount } = parseBudget(answer)

    if (!amountPattern.test(amount)) {
      return "Please enter an amount using numbers, like 5,000."
    }

    return null
  }

  if (answer === "") {
    return `Please add your ${step.label.toLowerCase()}.`
  }

  if (step.inputKind === "email" && !emailPattern.test(answer)) {
    return "Please enter a valid email address, like you@example.com."
  }

  if (step.inputKind === "tel" && !telephonePattern.test(answer)) {
    return "Please enter a valid phone number, using digits and an optional leading +."
  }

  if (step.choices && !step.choices.includes(answer)) {
    return "Please choose one of the options."
  }

  return null
}

export function findAnswerErrors(answers: ContactAnswers) {
  const errors: ContactAnswers = {}

  for (const step of getVisibleSteps(answers)) {
    const answer = answers[step.id] ?? ""

    if (step.isOptional && answer === "") {
      continue
    }

    if (answer.length > maxAnswerLength) {
      errors[step.id] = "Please shorten this answer."
      continue
    }

    const error = validateAnswer(step, answer)

    if (error) {
      errors[step.id] = error
    }
  }

  return errors
}

export function buildEnquirySubject(answers: ContactAnswers) {
  return `New project enquiry from ${answers.fullName}`
}

export function buildEnquiryText(answers: ContactAnswers) {
  const lines = getVisibleSteps(answers).map((step) => {
    const answer = answers[step.id] || skippedAnswerText
    return `${step.label}: ${answer}`
  })

  return lines.join("\n")
}

export function buildContactEmailHref(answers: ContactAnswers) {
  const subject = encodeURIComponent(buildEnquirySubject(answers))
  const body = encodeURIComponent(buildEnquiryText(answers))

  return `mailto:${contactEmail}?subject=${subject}&body=${body}`
}
