// F1 · Catalogue · Week 9 · one product at /products/:productId
import { useParams } from "react-router-dom"; // Week 9: npm install react-router-dom

export default function ProductDetailsPage() {
  const { productId } = useParams();

  // TODO: load the products, find the one with _id === productId
  // TODO: not found -> <p>Product not found</p>
  return <h1>Product {productId}</h1>;
}
