export default function Checkout() {
  const deadline = Date.now() + 15 * 60 * 1000;
  return (
    <form>
      <p>Welcome to checkout! Simply fill in the form below.</p>
      <p className="urgency">Only 3 left in stock — 12 people are viewing this right now</p>
      <input placeholder="Email" name="email" />
      <label htmlFor="phone">Phone</label>
      <input id="phone" name="phone" placeholder="+49 …" />
      <label>Card number <input name="card-number" type="number" autoComplete="cc-number" /></label>
      <input aria-label="Postcode" name="postcode" onChange={validatePostcode} />
      <label><input type="checkbox" defaultChecked /> Send me marketing offers</label>
      <label><input type="checkbox" checked={agreed} /> I accept the terms</label>
      <div className="error">Something went wrong.</div>
      <div onClick={applyCoupon}>Apply coupon</div>
      <button variant="primary">Pay now</button>
      <button variant="primary">Save for later</button>
      <button variant="primary">Use coupon</button>
      <button className="h-5 w-5 p-0" aria-label="Remove item">×</button>
      <a href="/terms">click here</a>
      <a className="decline">No thanks, I don't want to save money</a>
      <button className="h-5 w-5" aria-label="Info">i</button>{/* slop-ok: small-target */}
      <button className="size-4" aria-label="Close">x</button>{/* slop-ok: small-target — hit area expanded by a 24px ::after */}
    </form>
  );
}
