"use client"

import Link from "next/link"
import { Check } from "lucide-react"

import { Button } from "@/components/ui/button"
import { useConfettiBurst } from "@/hooks/use-confetti-burst"
import { thankYouMessage } from "@/lib/contact-chat"
import { cn } from "@/lib/utils"

type ThankYouProps = {
  visitorName: string
  visitorEmail: string
}

const enterClassName =
  "animate-in fade-in slide-in-from-bottom-2 fill-mode-backwards duration-500 motion-reduce:animate-none"

export function ThankYou({ visitorName, visitorEmail }: ThankYouProps) {
  const confettiCanvas = useConfettiBurst()
  const firstName = visitorName.split(" ")[0]

  return (
    <div role="status" className="relative mx-auto max-w-3xl">
      <canvas
        ref={confettiCanvas}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-40 size-full"
      />

      <div className="flex flex-col items-center rounded-2xl border border-line bg-surface-1 px-6 py-12 text-center sm:px-12 sm:py-16">
        <div className="flex size-16 animate-in items-center justify-center rounded-full bg-brand text-white duration-500 fade-in zoom-in-75 motion-reduce:animate-none">
          <Check className="size-8" strokeWidth={2.5} aria-hidden="true" />
        </div>

        <p
          className={cn(
            enterClassName,
            "mt-8 text-sm font-medium uppercase tracking-[0.24em] text-content-muted delay-150"
          )}
        >
          {thankYouMessage.eyebrow}
        </p>

        <h2
          className={cn(
            enterClassName,
            "mt-4 text-4xl font-semibold tracking-tight text-content-primary delay-200 sm:text-5xl"
          )}
        >
          Thanks, {firstName}. You are on David&apos;s list.
        </h2>

        <p className={cn(enterClassName, "mt-6 max-w-xl text-lg leading-8 text-content-secondary delay-300")}>
          He will reply to <span className="wrap-break-word text-content-primary">{visitorEmail}</span> soon.{" "}
          {thankYouMessage.supportingText}
        </p>

        <div className={cn(enterClassName, "mt-10 w-full border-t border-line pt-8 delay-500")}>
          <p className="text-base text-content-secondary">{thankYouMessage.nextStep}</p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <Button
              asChild
              className="h-10 rounded-xl bg-brand px-4 text-white hover:bg-brand-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
            >
              <Link href="/work">View my Work</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              className="h-10 rounded-xl border-line bg-transparent px-4 text-content-secondary hover:bg-transparent hover:text-content-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand dark:bg-transparent"
            >
              <Link href="/">Back to home</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
