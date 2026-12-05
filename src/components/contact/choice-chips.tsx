import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type ChoiceChipsProps = {
  label: string
  choices: string[]
  selectedChoice: string
  shouldFocusFirst: boolean
  onSelect: (choice: string) => void
}

export function ChoiceChips({
  label,
  choices,
  selectedChoice,
  shouldFocusFirst,
  onSelect,
}: ChoiceChipsProps) {
  return (
    <ul aria-label={label} className="flex flex-wrap gap-2">
      {choices.map((choice, index) => {
        const isSelected = choice === selectedChoice

        return (
          <li key={choice}>
            <Button
              type="button"
              variant="outline"
              autoFocus={shouldFocusFirst && index === 0}
              aria-pressed={isSelected}
              onClick={() => onSelect(choice)}
              className={cn(
                "h-10 rounded-xl border-line bg-surface-1 px-4 text-sm text-content-secondary hover:border-content-muted hover:bg-surface-2 hover:text-content-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand dark:border-line dark:bg-surface-1 dark:hover:bg-surface-2",
                isSelected && "border-brand text-content-primary dark:border-brand"
              )}
            >
              {choice}
            </Button>
          </li>
        )
      })}
    </ul>
  )
}
