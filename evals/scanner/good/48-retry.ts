// A request budget, not a sales timer
export async function retry(run: () => Promise<Response>, timeout: number) {
  const deadline = Date.now() + timeout
  const pattern = /["'`]\/\*/ // a quote and a comment opener inside a pattern
  for (;;) {
    const res = await run()
    if (res.ok || Date.now() > deadline) return res
    console.warn(`⚠️ retry ${pattern.source}`, "An error occurred")
  }
}
export const globs = ["src/**/*.ts", `${"app"}/**/*.tsx`]
