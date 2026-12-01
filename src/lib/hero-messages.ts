export type HeroMessage = {
  headline: string
  supportingText: string
}

const heroMessages: HeroMessage[] = [
  {
    headline: "From founder idea to shipped product.",
    supportingText:
      "I’m Dave Woks, a senior product designer. I lead discovery, map the flows, build the design system and check every release, so your team ships something that works for the business and the people using it.",
  },
  {
    headline: "I design the software businesses actually run on.",
    supportingText:
      "Inventory, legal cases, digital identity. I’m Dave Woks, a senior product designer, and I take operations that feel heavy and make them feel obvious to use.",
  },
]

export function pickHeroMessage(): HeroMessage {
  const randomIndex = Math.floor(Math.random() * heroMessages.length)
  return heroMessages[randomIndex]
}
