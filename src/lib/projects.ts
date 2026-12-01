export type FeaturedProject = {
  name: string
  category: string
  summary: string
  status: string
}

export type ShapedProduct = {
  name: string
  category: string
}

export const featuredProjects: FeaturedProject[] = [
  {
    name: "SQ Office",
    category: "Placeholder category",
    summary:
      "Placeholder summary. Case study copy and visuals will come from the SQ Office Figma file.",
    status: "In design",
  },
  {
    name: "Attornx",
    category: "Legal technology",
    summary:
      "A platform that connects individuals with verified lawyers, including Matt, an AI legal assistant that turns legal questions into structured case drafts.",
    status: "Website live, app in development",
  },
  {
    name: "Doorade",
    category: "Placeholder category",
    summary:
      "Placeholder summary. Case study copy and visuals will come from the Doorade Figma file.",
    status: "Website built, app in development",
  },
]

export const shapedProducts: ShapedProduct[] = [
  { name: "SQ Office", category: "Placeholder category" },
  { name: "Attornx", category: "Legal technology" },
  { name: "Doorade", category: "Placeholder category" },
  { name: "Shoppa", category: "Commerce management" },
  { name: "Deets", category: "Digital identity" },
  { name: "DC App", category: "Church management" },
]
