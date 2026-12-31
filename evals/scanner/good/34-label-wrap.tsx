export function City({ v, set }: Props) {
  return (
    <label className="grid gap-1">
      <span className="text-sm font-medium">
        City
      </span>
      <input name="city" autoComplete="address-level2" placeholder="Hanoi" value={v} />
    </label>
  )
}
