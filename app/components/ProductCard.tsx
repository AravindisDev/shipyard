
import Link from "next/link";
import { Product } from "../data/products";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Link href={`/products/${product.id}`} className="product-card">
      <div className="product-image">
        <span>{product.emoji}</span>
      </div>

      <div className="product-info">
        <p className="product-category">{product.category}</p>
        <h2>{product.name}</h2>
        <p className="product-tagline">{product.tagline}</p>

        <div className="product-bottom">
          <strong>${product.price}</strong>
          <span>View product →</span>
        </div>
      </div>
    </Link>
  );
}
