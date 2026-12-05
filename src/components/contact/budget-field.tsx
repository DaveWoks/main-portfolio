import { ChevronDown } from "lucide-react"

import { currencyOptions, formatBudget, maxAnswerLength, parseBudget } from "@/lib/contact-chat"
import { cn } from "@/lib/utils"

type BudgetFieldProps = {
  amountId: string
  value: string
  placeholder: string
  hasError: boolean
  errorId: string
  shouldFocus: boolean
  className?: string
  onChange: (value: string) => void
}

export function BudgetField({
  amountId,
  value,
  placeholder,
  hasError,
  errorId,
  shouldFocus,
  className,
  onChange,
}: BudgetFieldProps) {
  const { currency, amount } = parseBudget(value)

  return (
    <div className={cn("flex min-w-0 flex-1 items-center gap-2", className)}>
      {/* The native select stays on top, invisible, so the closed state can show only the currency code. */}
      <div className="relative flex h-10 shrink-0 items-center gap-1 rounded-xl border border-line bg-surface-2 px-3 text-sm font-medium text-content-primary focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-brand">
        {currency}
        <ChevronDown className="size-4 text-content-muted" aria-hidden="true" />
        <select
          aria-label="Currency"
          value={currency}
          onChange={(event) => onChange(formatBudget(event.target.value, amount))}
          className="absolute inset-0 cursor-pointer opacity-0"
        >
          {currencyOptions.map((option) => (
            <option key={option.code} value={option.code}>
              {option.code}, {option.name}
            </option>
          ))}
        </select>
      </div>
      <label htmlFor={amountId} className="sr-only">
        Amount
      </label>
      <input
        id={amountId}
        inputMode="decimal"
        maxLength={maxAnswerLength}
        value={amount}
        autoFocus={shouldFocus}
        aria-invalid={hasError}
        aria-describedby={hasError ? errorId : undefined}
        onChange={(event) => onChange(formatBudget(currency, event.target.value.replaceAll(" ", "")))}
        placeholder={placeholder}
        className="h-10 min-w-0 flex-1 bg-transparent px-2 text-base text-content-primary outline-none placeholder:text-content-muted"
      />
    </div>
  )
}
