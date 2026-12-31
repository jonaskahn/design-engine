import * as React from "react"
import { cn } from "@/lib/utils"

/** Pair with <Label htmlFor>. */
export function Textarea({ className, placeholder, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      placeholder={placeholder}
      className={cn("min-h-16 w-full rounded-md border bg-transparent px-3 py-2 text-base", className)}
      {...props}
    />
  )
}
