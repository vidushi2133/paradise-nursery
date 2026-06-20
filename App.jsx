import { useState } from "react";
import ProductList from "./ProductList";
import CartItem from "./CartItem";
import "./App.css";

function App() {
  // "landing" | "products" | "cart"
  const [view, setView] = useState("landing");

  if (view === "cart") {
    return <CartItem onContinueShopping={() => setView("products")} />;
  }

  if (view === "products") {
    return <ProductList onCartOpen={() => setView("cart")} />;
  }

  return (
    <div className="landing-wrapper">
      <div className="landing-overlay">
        <header className="landing-header">
          <span className="landing-logo-leaf">🌿</span>
          <span className="landing-logo-text">Paradise Nursery</span>
        </header>

        <main className="landing-main">
          <p className="landing-eyebrow">Rooted in beauty</p>
          <h1 className="landing-headline">
            Bring the&nbsp;
            <em>outdoors&nbsp;in.</em>
          </h1>
          <p className="landing-sub">
            Handpicked tropical &amp; air-purifying plants, delivered to your
            door. Find the perfect green companion for every corner of your
            home.
          </p>
          <button
            className="landing-cta"
            onClick={() => setView("products")}
          >
            Get Started
          </button>
        </main>

        <footer className="landing-footer">
          <span>© {new Date().getFullYear()} Paradise Nursery</span>
        </footer>
      </div>
    </div>
  );
}

export default App;
