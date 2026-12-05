import Link from "next/link"
import { Check } from "lucide-react"

import { Button } from "@/components/ui/button"
import { thankYouMessage } from "@/lib/contact-chat"
import { cn } from "@/lib/utils"

const enterClassName =
  "animate-in fade-in slide-in-from-bottom-2 fill-mode-backwards duration-500 motion-reduce:animate-none"

export function ThankYou() {
  return (
    <div role="status" className="flex flex-col items-center py-12 text-center sm:py-20">
      <div className="flex size-16 animate-in items-center justify-center rounded-full border border-brand text-brand duration-500 fade-in zoom-in-75 motion-reduce:animate-none">
        <Check className="size-7" strokeWidth={2} aria-hidden="true" />
      </div>
      <h2
        className={cn(enterClassName, "mt-8 text-4xl font-semibold tracking-tight text-content-primary delay-150 sm:text-5xl")}
      >
        {thankYouMessage.headline}
      </h2>
      <p className={cn(enterClassName, "mt-6 max-w-2xl text-lg leading-8 text-content-secondary delay-300")}>
        {thankYouMessage.supportingText}
      </p>
      <Button
        asChild
        variant="outline"
        className={cn(enterClassName, "mt-10 h-10 rounded-xl border-line bg-transparent px-4 text-content-secondary delay-500 hover:bg-transparent hover:text-content-primary dark:bg-transparent")}
      >
        <Link href="/">Back to home</Link>
      </Button>
    </div>
  )
}
