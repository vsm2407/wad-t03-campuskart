// F2 · Cart & Checkout · Week 8 · the checkout form with controlled inputs.
// Week 2's checks again: name, a 10-digit mobile, address.
// Use it:  <CheckoutForm onPlaceOrder={(address) => ...} />
import { useState } from "react";

export default function CheckoutForm(props) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [line, setLine] = useState("");
  const [error, setError] = useState("");

  function submit(event) {
    event.preventDefault();
    // TODO: check the three fields; on a problem, setError("Enter a 10-digit mobile number") etc.
    // TODO: all good -> props.onPlaceOrder({ name, phone, line })
  }

  return (
    <form onSubmit={submit}>
      <h2 className="h5">Delivery details</h2>
      <input className="form-control mb-2" placeholder="Full name *" value={name}
             onChange={(event) => setName(event.target.value)} />
      {/* TODO: Mobile number * and Delivery address * the same way */}
      {error && <div className="text-danger mb-2">{error}</div>}
      <p>Payment: Cash on delivery</p>
      <button className="btn btn-ck" type="submit">Place order</button>
    </form>
  );
}
