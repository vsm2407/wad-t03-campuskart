// F2 · Cart & Checkout · Week 8 · one row of the cart.
// Use it:  <CartItem item={item} onQtyChange={...} onRemove={...} />
// item looks like { productId, name, price, qty }
export default function CartItem(props) {
  const item = props.item;

  return (
    <tr>
      <td>{item.name}</td>
      <td>₹{item.price}</td>
      <td>
        {/* TODO: a <select> with 1 to 5; onChange calls props.onQtyChange(item.productId, newQty) */}
        {item.qty}
      </td>
      <td>₹{item.price * item.qty}</td>
      <td>
        <button className="btn btn-sm btn-outline-danger" onClick={() => props.onRemove(item.productId)}>
          Remove
        </button>
      </td>
    </tr>
  );
}
