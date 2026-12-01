import * as React from "react"

import { cn } from "@/lib/utils"

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "flex field-sizing-content min-h-28 w-full rounded-[10px] border border-line-strong bg-surface-1 px-3.5 py-3 text-base text-fg transition-colors outline-none placeholder:text-fg-faint hover:border-white/20 focus-visible:border-accent focus-visible:ring-3 focus-visible:ring-accent/25 focus-visible:outline-none disabled:cursor-not-allowed disabled:bg-surface-2 disabled:opacity-50 aria-invalid:border-bad aria-invalid:ring-3 aria-invalid:ring-bad/20 md:text-[15px]",
        className
      )}
      {...props}
    />
  )
}

export { Textarea }
