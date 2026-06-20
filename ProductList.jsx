import { useSelector, useDispatch } from "react-redux";
import { addItem } from "./CartSlice";
import AboutUs from "./AboutUs";

// ── Plant catalogue ──────────────────────────────────────────────────────────
const PLANTS = [
  // Tropical
  {
    category: "🌴 Tropical",
    items: [
      {
        name: "Monstera Deliciosa",
        cost: 24.99,
        image:
          "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&w=400&q=70",
      },
      {
        name: "Bird of Paradise",
        cost: 39.99,
        image:
          "https://images.unsplash.com/photo-1520412099551-62b6bafeb5bb?auto=format&fit=crop&w=400&q=70",
      },
      {
        name: "Fiddle Leaf Fig",
        cost: 34.99,
        image:
          "https://images.unsplash.com/photo-1632207691143-643e2a9a9361?auto=format&fit=crop&w=400&q=70",
      },
      {
        name: "Banana Plant",
        cost: 29.99,
        image:
          "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=400&q=70",
      },
    ],
  },
  // Air-Purifying
  {
    category: "🌬️ Air-Purifying",
    items: [
      {
        name: "Peace Lily",
        cost: 18.99,
        image:
          "https://images.unsplash.com/photo-1593482892290-f54927ae1bb6?auto=format&fit=crop&w=400&q=70",
      },
      {
        name: "Snake Plant",
        cost: 21.99,
        image:
          "https://images.unsplash.com/photo-1593691509543-c55fb32d8de5?auto=format&fit=crop&w=400&q=70",
      },
      {
        name: "Spider Plant",
        cost: 14.99,
        image:
          "https://images.unsplash.com/photo-1572688484438-313a6e50c333?auto=format&fit=crop&w=400&q=70",
      },
      {
        name: "Aloe Vera",
        cost: 12.99,
        image:
          "https://images.unsplash.com/photo-1596547609652-9cf5d8c10616?auto=format&fit=crop&w=400&q=70",
      },
    ],
  },
  // Succulents & Cacti
  {
    category: "🌵 Succulents & Cacti",
    items: [
      {
        name: "Echeveria",
        cost: 9.99,
        image:
          "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?auto=format&fit=crop&w=400&q=70",
      },
      {
        name: "Golden Barrel Cactus",
        cost: 15.99,
        image:
          "https://images.unsplash.com/photo-1512428559087-560fa5ceab42?auto=format&fit=crop&w=400&q=70",
      },
      {
        name: "String of Pearls",
        cost: 13.99,
        image:
          "https://images.unsplash.com/photo-1622383563227-04401ab4e5ea?auto=format&fit=crop&w=400&q=70",
      },
      {
        name: "Haworthia",
        cost: 11.99,
        image:
          "https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?auto=format&fit=crop&w=400&q=70",
      },
    ],
  },
];

// ── Component ─────────────────────────────────────────────────────────────────
function ProductList({ onCartOpen }) {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const totalCount = cartItems.reduce((sum, i) => sum + i.quantity, 0);
  const cartNames = new Set(cartItems.map((i) => i.name));

  const handleAdd = (plant) => {
    dispatch(addItem(plant));
  };

  return (
    <div className="pl-page">
      {/* ── Navigation ── */}
      <nav className="pl-nav">
        <div className="pl-nav-brand">
          <span>🌿</span>
          <span>Paradise Nursery</span>
        </div>
        <div className="pl-nav-actions">
          <span style={{ fontSize: "0.9rem", color: "#555" }}>
            {totalCount > 0
              ? `${totalCount} item${totalCount > 1 ? "s" : ""} in cart`
              : "Cart is empty"}
          </span>
          <button className="pl-cart-btn" onClick={onCartOpen} aria-label="Open cart">
            🛒
            {totalCount > 0 && (
              <span className="pl-cart-count">{totalCount}</span>
            )}
          </button>
        </div>
      </nav>

      {/* ── Page body ── */}
      <div className="pl-content">
        <AboutUs />

        {PLANTS.map(({ category, items }) => (
          <section key={category} className="pl-category">
            <h2 className="pl-category-title">{category}</h2>
            <div className="pl-grid">
              {items.map((plant) => {
                const inCart = cartNames.has(plant.name);
                return (
                  <div className="plant-card" key={plant.name}>
                    <img
                      className="plant-card-img"
                      src={plant.image}
                      alt={plant.name}
                      loading="lazy"
                    />
                    <div className="plant-card-body">
                      <div className="plant-card-name">{plant.name}</div>
                      <div className="plant-card-price">
                        ${plant.cost.toFixed(2)}
                      </div>
                      <div className="plant-card-btn">
                        <button
                          onClick={() => handleAdd(plant)}
                          disabled={inCart}
                          aria-pressed={inCart}
                        >
                          {inCart ? "✓ Added" : "Add to Cart"}
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

export default ProductList;
