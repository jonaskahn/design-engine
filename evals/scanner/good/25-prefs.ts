// Domain code with no UI in it
export const session = { expiresAt: Date.now() + 15 * 60_000 }
export interface Transfer { from: string; to: string }
export const units = { fontUnits: 1000 }
export type FontFamily = "Inter" | "Source Serif 4"
export function validateField(v: string) { return v.length > 0 }
export const label = `${3}x faster decode path (benchmarks/decode.md)`
