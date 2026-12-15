// F3 · Orders · Week 8 · a status in its colour: Placed blue, Shipped orange, Delivered green.
// Use it:  <StatusBadge status="SHIPPED" />
const LOOK = {
  PLACED: { label: "Placed", className: "bg-primary" },
  SHIPPED: { label: "Shipped", className: "bg-warning text-dark" },
  DELIVERED: { label: "Delivered", className: "bg-success" }
};

export default function StatusBadge(props) {
  const look = LOOK[props.status];
  // TODO: if look is undefined (an unknown status), show the status text in a grey badge
  return <span className={"badge " + look.className}>{look.label}</span>;
}
