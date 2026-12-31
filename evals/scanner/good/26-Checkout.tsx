import { useForm } from "react-hook-form"
export function Address() {
  const { register, formState: { errors } } = useForm({ mode: "onBlur" })
  return (
    <form>
      <div className="grid gap-1.5">
        <label htmlFor="postcode">Postcode</label>
        <input id="postcode" autoComplete="postal-code" inputMode="numeric" className="h-10 rounded-md border px-3 text-base" {...register("postcode")} />
        {errors.postcode && <p id="postcode-error" className="text-sm text-destructive">Enter the 5 digits of your postcode.</p>}
      </div>
      <label className="flex items-center gap-2">
        <input type="checkbox" name="newsletter" defaultChecked={false} />
        Send me the monthly newsletter
      </label>
      <button type="submit" className="h-11 rounded-md bg-primary px-5 text-primary-foreground">Pay €48.00</button>
    </form>
  )
}
