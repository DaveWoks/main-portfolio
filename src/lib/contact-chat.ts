export type ChatAuthor = "visitor" | "david"

export type ChatMessage = {
  id: string
  author: ChatAuthor
  text: string
}

export type StarterPrompt = {
  title: string
  prompt: string
}

export const contactChatIntro = {
  eyebrow: "Contact",
  headline: "Placeholder headline inviting visitors to ask anything.",
  supportingText:
    "Placeholder line explaining that visitors can ask about projects, process, or availability.",
}

export const starterPrompts: StarterPrompt[] = [
  {
    title: "Placeholder: availability",
    prompt: "Placeholder question about availability for new work.",
  },
  {
    title: "Placeholder: process",
    prompt: "Placeholder question about how a project usually runs.",
  },
  {
    title: "Placeholder: past work",
    prompt: "Placeholder question about a past product or case study.",
  },
  {
    title: "Placeholder: working together",
    prompt: "Placeholder question about starting a project together.",
  },
]

export const placeholderReply =
  "Placeholder reply. Answers are not connected yet, so this message stands in until the reply source is chosen."
