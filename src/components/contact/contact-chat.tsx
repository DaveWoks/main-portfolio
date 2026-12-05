"use client"

import { ChatComposer } from "@/components/contact/chat-composer"
import { ChatMessageItem } from "@/components/contact/chat-message-item"
import { Container } from "@/components/layout/container"
import { Button } from "@/components/ui/button"
import { useContactChat } from "@/hooks/use-contact-chat"
import { contactEmail, contactEmailHref } from "@/lib/contact"
import { contactChatIntro, starterPrompts } from "@/lib/contact-chat"
import { cn } from "@/lib/utils"

export function ContactChat() {
  const { messages, isReplying, hasStarted, threadEnd, sendMessage } = useContactChat()

  return (
    <section aria-labelledby="contact-chat-heading" className="py-20 sm:py-24 lg:py-32">
      <Container>
        <div className="mx-auto flex max-w-3xl flex-col gap-8">
          <header className={cn("text-center", hasStarted && "sr-only")}>
            <p className="text-sm font-medium uppercase tracking-[0.24em] text-content-muted">
              {contactChatIntro.eyebrow}
            </p>
            <h1
              id="contact-chat-heading"
              className="mt-6 text-4xl font-semibold tracking-tight text-content-primary sm:text-5xl"
            >
              {contactChatIntro.headline}
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-content-secondary">
              {contactChatIntro.supportingText}
            </p>
          </header>

          {hasStarted && (
            <ol aria-label="Conversation" aria-live="polite" className="flex flex-col gap-8">
              {messages.map((message) => (
                <ChatMessageItem key={message.id} message={message} />
              ))}
              {isReplying && (
                <li className="animate-in text-sm text-content-muted duration-300 fade-in motion-reduce:animate-none">
                  David is replying
                </li>
              )}
            </ol>
          )}

          <div className="sticky bottom-24 flex flex-col gap-3 bg-page pt-2">
            <ChatComposer isDisabled={isReplying} onSend={sendMessage} />
            <p className="text-center text-sm text-content-muted">
              Prefer email?{" "}
              <a
                href={contactEmailHref}
                className="rounded-sm text-content-secondary underline-offset-4 transition-colors duration-200 hover:text-content-primary hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand motion-reduce:transition-none"
              >
                {contactEmail}
              </a>
            </p>
          </div>

          {hasStarted && <div ref={threadEnd} aria-hidden="true" className="scroll-mb-24" />}

          {!hasStarted && (
            <ul aria-label="Suggested questions" className="grid gap-3 sm:grid-cols-2">
              {starterPrompts.map((starterPrompt) => (
                <li key={starterPrompt.title}>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => sendMessage(starterPrompt.prompt)}
                    className="h-auto min-h-10 w-full flex-col items-start gap-1 whitespace-normal rounded-xl border-line bg-transparent px-4 py-3 text-left hover:bg-surface-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand dark:bg-transparent"
                  >
                    <span className="text-sm font-medium text-content-primary">
                      {starterPrompt.title}
                    </span>
                    <span className="text-sm font-normal text-content-secondary">
                      {starterPrompt.prompt}
                    </span>
                  </Button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </Container>
    </section>
  )
}
