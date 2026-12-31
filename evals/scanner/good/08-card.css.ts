import { style, globalStyle } from "@vanilla-extract/css"
import { vars } from "./theme.css"

export const card = style({
  padding: vars.space.md,
  border: `1px solid ${vars.color.line}`,
  borderRadius: vars.radius.md,
  selectors: { "&:focus-visible": { outline: `2px solid ${vars.color.focus}` } },
})
export const thead = style({ borderBottom: `1px solid ${vars.color.line}`, textAlign: "start" })
globalStyle("table td", { paddingBlock: vars.space.sm })
