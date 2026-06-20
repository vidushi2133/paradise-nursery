import { useSelector, useDispatch } from "react-redux";
import { removeItem, updateQuantity } from "./CartSlice";

function CartItem({ onContinueShopping }) {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  // ── Derived totals ──────────────────────────────────────────────────────────
  const totalAmount = cartItems.reduce(
    (sum, item) => sum + item.cost * item.quantity,
    0
  );

  // ── Handlers ───────────────────────────────────────────────────────────────
  const handleIncrement = (item) => {
    dispatch(updateQuantity({ name: item.name, quantity: item.quantity + 1 }));
  };

  const handleDecrement = (item) => {
    if (item.quantity <= 1) {
      dispatch(removeItem(item.name));
    } else {
      dispatch(updateQuantity({ name: item.name, quantity: item.quantity - 1 }));
    }
  };

  const handleRemove = (name) => {
    dispatch(removeItem(name));
  };

  const handleCheckout = () => {
    alert("🌿 Checkout coming soon! Thank you for shopping at Paradise Nursery.");
  };

  // ── Render ─────────────────────────────────────────────────────────────────
  return (
    <div className="cart-page">
      {/* Navigation */}
      <nav className="cart-nav">
        <div className="cart-nav-brand">
          <span>🌿</span>
          <span>Paradise Nursery</span>
        </div>
        <button
          className="btn-secondary"
          style={{ flex: "unset", minWidth: "auto" }}
          onClick={onContinueShopping}
        >
          ← Continue Shopping
        </button>
      </nav>

      <div className="cart-content">
        <h1 className="cart-title">Your Cart</h1>

        {cartItems.length === 0 ? (
          <div className="cart-empty">
            <p>🪴 Your cart is empty.</p>
            <p style={{ marginTop: "0.5rem", fontSize: "0.9rem" }}>
              Head back to the shop and find your perfect plant!
            </p>
          </div>
        ) : (
          <>
            {/* Item list */}
            {cartItems.map((item) => (
              <div className="cart-item-card" key={item.name}>
                {/* Image */}
                <img
                  className="cart-item-img"
                  src={item.image}
                  alt={item.name}
                />

                {/* Info */}
                <div className="cart-item-info">
                  <div className="cart-item-name">{item.name}</div>
                  <div className="cart-item-unit">
                    ${item.cost.toFixed(2)} each
                  </div>
                </div>

                {/* Quantity controls */}
                <div className="cart-item-controls">
                  <button
                    className="qty-btn"
                    onClick={() => handleDecrement(item)}
                    aria-label={`Decrease quantity of ${item.name}`}
                  >
                    −
                  </button>
                  <span className="qty-value">{item.quantity}</span>
                  <button
                    className="qty-btn"
                    onClick={() => handleIncrement(item)}
                    aria-label={`Increase quantity of ${item.name}`}
                  >
                    +
                  </button>
                </div>

                {/* Subtotal */}
                <div className="cart-item-subtotal">
                  ${(item.cost * item.quantity).toFixed(2)}
                </div>

                {/* Delete */}
                <button
                  className="cart-delete-btn"
                  onClick={() => handleRemove(item.name)}
                  aria-label={`Remove ${item.name} from cart`}
                  title="Remove item"
                >
                  🗑️
                </button>
              </div>
            ))}

            {/* Total */}
            <div className="cart-total-row">
              <span className="cart-total-label">Total</span>
              <span className="cart-total-value">${totalAmount.toFixed(2)}</span>
            </div>

            {/* Actions */}
            <div className="cart-actions">
              <button className="btn-secondary" onClick={onContinueShopping}>
                ← Continue Shopping
              </button>
              <button className="btn-primary" onClick={handleCheckout}>
                Checkout →
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default CartItem;
