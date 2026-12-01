export const audiences = ["Recruiters", "Engineers", "Clients", "Businesses"] as const

export type Audience = (typeof audiences)[number]
