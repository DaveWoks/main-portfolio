import type { CSSProperties } from "react"

type RevealTextProps = {
  text: string
}

type RevealWord = {
  characters: string[]
  firstCharacterIndex: number
}

function splitIntoWords(text: string): RevealWord[] {
  const words: RevealWord[] = []
  let characterCount = 0

  for (const word of text.split(" ")) {
    const characters = Array.from(word)
    words.push({ characters, firstCharacterIndex: characterCount })
    characterCount += characters.length
  }

  return words
}

// Splits text into letters that rise in one after another inside a Reveal. Screen readers get the plain text.
export function RevealText({ text }: RevealTextProps) {
  const words = splitIntoWords(text)

  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, wordIndex) => (
          <span key={wordIndex}>
            <span className="inline-block whitespace-nowrap">
              {word.characters.map((character, characterIndex) => (
                <span
                  key={characterIndex}
                  className="reveal-character"
                  style={{ "--character-index": word.firstCharacterIndex + characterIndex } as CSSProperties}
                >
                  {character}
                </span>
              ))}
            </span>{" "}
          </span>
        ))}
      </span>
    </>
  )
}
