import type { Meta, StoryObj } from "@storybook/react"
import { Reaction } from "./Reaction"
const meta: Meta<typeof Reaction> = { component: Reaction }
export default meta
// real user content: chat reactions
export const Thumbs: StoryObj<typeof Reaction> = { args: { value: "👍", count: 4 } }
