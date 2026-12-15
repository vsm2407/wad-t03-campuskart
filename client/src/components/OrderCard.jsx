// F3 · Orders · Week 8 · one order. State remembers whether the details are open.
// Use it:  <OrderCard order={order} />
import { useState } from "react";
import StatusBadge from "./StatusBadge.jsx";

export default function OrderCard(props) {
  const order = props.order;
  const [open, setOpen] = useState(false);

  return (
    <div className="card p-3 mb-3">
      <div className="d-flex justify-content-between">
        <div>
          <strong>{order._id}</strong> · {new Date(order.createdAt).toLocaleDateString("en-GB")}
        </div>
        <div className="text-end">
          <div className="fw-bold">₹{order.total}</div>
          <StatusBadge status={order.status} />
        </div>
      </div>
      <button className="btn btn-link p-0 text-start" onClick={() => setOpen(!open)}>
        {open ? "Hide details" : "View details"}
      </button>
      {open && (
        <ul className="mb-0">
          {/* TODO: one <li key={item.productId}> per item: name × qty · ₹price */}
        </ul>
      )}
    </div>
  );
}
