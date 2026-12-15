// F3 · Orders · Week 8 · my orders.
// Week 8:  load /data/orders.json in useEffect, keep Priya's (userId "u1"), newest first.
// Week 10: GET /api/orders with api.js instead.
import { useEffect, useState } from "react";
import OrderCard from "../components/OrderCard.jsx";

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    // TODO: fetch("/data/orders.json") -> keep userId === "u1" -> sort newest first -> setOrders(...)
  }, []);

  return (
    <div>
      <h1>My orders</h1>
      {/* TODO: filter buttons: All, Placed, Shipped, Delivered */}
      {orders.map((order) => (
        <OrderCard key={order._id} order={order} />
      ))}
    </div>
  );
}
