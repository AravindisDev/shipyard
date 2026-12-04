
import ProductCard from "./components/ProductCard";
import { products } from "./data/products";

export default function Home() {
  return (
    <main className="container">
      <header className="hero">
        <p className="eyebrow">THE FUTURE OF SHOPPING</p>
        <h1>Find your next favourite thing.</h1>
        <p>
          Explore our collection of useful gadgets, everyday essentials,
          and products made for your lifestyle.
        </p>
      </header>

      <section className="catalog">
        <div className="section-heading">
          <div>
            <p className="eyebrow">OUR COLLECTION</p>
            <h2>Explore products</h2>
          </div>
          <span>{products.length} products</span>
        </div>

        <div className="product-grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </main>
  );
}
