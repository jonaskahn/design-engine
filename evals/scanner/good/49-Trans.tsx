import { Trans } from "@lingui/react"
export const Save = ({ save }: Props) => <button type="button" onClick={() => save({ draft: true })}><Trans id="orders.save" /></button>
export const Undo = ({ undo }: Props) => (
  <button type="button" aria-label="Undo delete" onClick={() => { if (undo.count > 0) undo.run() }}>
    <ArrowIcon />
  </button>
)
// don't add a stripe; it's a "border-l-4" by habit
export const Row = ({ row }: Props) => <p>It's {row.name}, isn't it? {/* 🚀 was here */}</p>
