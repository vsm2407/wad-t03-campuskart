// Built together in Week 8. Week 9: replace the buttons with <Link to="/products"> etc.
export default function Navbar(props) {
  const go = props.onNavigate;

  return (
    <nav className="navbar navbar-expand navbar-dark bg-dark">
      <div className="container">
        <button className="navbar-brand btn btn-link" onClick={() => go("home")}>
          CampusKart
        </button>
        <div className="navbar-nav ms-auto">
          <button className="nav-link btn btn-link" onClick={() => go("home")}>Home</button>
          <button className="nav-link btn btn-link" onClick={() => go("products")}>Products</button>
          <button className="nav-link btn btn-link" onClick={() => go("cart")}>Cart 0</button>
          <button className="nav-link btn btn-link" onClick={() => go("orders")}>My Orders</button>
        </div>
      </div>
    </nav>
  );
}
