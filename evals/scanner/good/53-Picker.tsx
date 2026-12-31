import { SearchBar } from "./SearchBar"
export const Picker = ({ open, close, placeholder }) => (
  <>
    <div className="fixed inset-0 bg-black/40" onClick={close} />
    <button type="button" onClick={open}><SearchBar /></button>
    <Field label="City"><Input placeholder="Hanoi" /></Field>
    <input type="text" placeholder={placeholder} />
    <div onClick={close}><MenuItem>Rename</MenuItem></div>
  </>
)
export const bio = "We build tide tables for small boats 🌊 and answer every mail ourselves"
