// F3 · Orders · Week 9 · the admin frame: a sidebar and an <Outlet /> for the page inside.
import { Link, Outlet } from "react-router-dom";

export default function AdminLayout() {
  return (
    <div className="row">
      <aside className="col-md-3 col-lg-2">
        <h2 className="h6">Admin</h2>
        <nav className="nav flex-column">
          <Link className="nav-link" to="/admin/products">Products</Link>
          <Link className="nav-link" to="/admin/orders">Orders</Link>
        </nav>
      </aside>
      <section className="col-md-9 col-lg-10">
        <Outlet />
      </section>
    </div>
  );
}
