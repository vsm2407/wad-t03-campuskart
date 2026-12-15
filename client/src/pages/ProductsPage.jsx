// F1 · Catalogue · Week 8 · the products page.
// Week 8:  load /data/products.json in useEffect, keep the search text in useState, show matching cards.
// Week 10: load from your API instead (api.js), 8 per page with <Pager />, category filter.
import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard.jsx";

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [searchText, setSearchText] = useState("");

  useEffect(() => {
    // TODO: fetch("/data/products.json") -> response.json() -> setProducts(...)
  }, []);

  // TODO: keep only products whose name includes searchText (ignore capitals)
  const shown = products;

  return (
    <div>
      <h1>Shop products</h1>
      <input
        className="form-control mb-3"
        placeholder="Search notebooks, pens, books…"
        value={searchText}
        onChange={(event) => setSearchText(event.target.value)}
      />
      <p>{shown.length} products found</p>
      <div className="row g-3">
        {shown.map((product) => (
          <div className="col-12 col-md-6 col-lg-3" key={product._id}>
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </div>
  );
}
