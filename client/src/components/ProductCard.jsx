// F1 · Catalogue · Week 8 · one product card. Everything it shows comes from props.
// Use it:  <ProductCard product={product} />
// Week 9: wrap the name in <Link to={"/products/" + product._id}> and call addToCart from CartContext.
export default function ProductCard(props) {
  const product = props.product;

  return (
    <div className="card h-100 p-2">
      <img src={product.image} alt={product.name} className="card-img-top" />
      <h5>{product.name}</h5>
      <p className="price">₹{product.price}</p>
      {/* TODO: stock note: "In stock", "Only 2 left" (stock 1–5) or "Out of stock" */}
      <button className="btn btn-ck">Add to cart</button>
    </div>
  );
}
