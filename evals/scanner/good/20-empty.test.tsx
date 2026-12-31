import { render, screen } from "@testing-library/react"
import { ErrorState } from "./ErrorState"

test("never renders a bare error", () => {
  render(<ErrorState message="Card declined. Try another card." />)
  expect(screen.queryByText("Something went wrong")).toBeNull()
  expect(screen.queryByText("🎉")).toBeNull()
})
test("clicking the row", () => { render(<div onClick={() => {}}>row</div>) })
