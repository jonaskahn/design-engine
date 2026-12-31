export function SearchBar({ q, setQ }: Props) {
  return (
    <div role="search">
      <MagnifyingGlass aria-hidden />
      <input
        type="search"
        placeholder="Order number or name"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        aria-label="Search orders"
      />
    </div>
  )
}
