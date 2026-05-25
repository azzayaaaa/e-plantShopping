import { Trash2 } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { removeItem, updateQuantity } from "./CartSlice.jsx";

function CartItem() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cartItems = useSelector((state) => state.cart.items);

  const totalQuantity = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const totalCost = cartItems.reduce(
    (sum, item) => sum + item.cost * item.quantity,
    0
  );

  const increaseQuantity = (item) => {
    dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }));
  };

  const decreaseQuantity = (item) => {
    dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }));
  };

  const checkout = () => {
    alert("Thank you for shopping with Paradise Nursery!");
  };

  return (
    <main className="cart-page">
      <header className="shop-header">
        <button
          className="text-button"
          type="button"
          onClick={() => navigate("/products")}
        >
          Continue Shopping
        </button>
        <h1>Shopping Cart</h1>
      </header>

      <section className="content-wrap cart-layout">
        <div className="cart-list" aria-live="polite">
          {cartItems.length === 0 ? (
            <div className="empty-cart">
              <h2>Your cart is empty</h2>
              <p>Browse the plant collection and add your favorites.</p>
              <button type="button" onClick={() => navigate("/products")}>
                Continue Shopping
              </button>
            </div>
          ) : (
            cartItems.map((item) => (
              <article className="cart-item" key={item.id}>
                <img src={item.image} alt={item.name} />
                <div className="cart-item-details">
                  <h2>{item.name}</h2>
                  <p>Unit cost: ${item.cost.toFixed(2)}</p>
                  <div className="quantity-controls">
                    <button
                      type="button"
                      aria-label={`Decrease ${item.name} quantity`}
                      onClick={() => decreaseQuantity(item)}
                    >
                      -
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      type="button"
                      aria-label={`Increase ${item.name} quantity`}
                      onClick={() => increaseQuantity(item)}
                    >
                      +
                    </button>
                  </div>
                </div>
                <div className="cart-item-actions">
                  <strong>${(item.cost * item.quantity).toFixed(2)}</strong>
                  <button
                    className="remove-button"
                    type="button"
                    onClick={() => dispatch(removeItem(item.id))}
                  >
                    <Trash2 size={18} aria-hidden="true" />
                    Remove
                  </button>
                </div>
              </article>
            ))
          )}
        </div>

        <aside className="cart-summary" aria-label="Cart summary">
          <h2>Order Summary</h2>
          <div>
            <span>Total quantity of items</span>
            <strong>{totalQuantity}</strong>
          </div>
          <div>
            <span>Total cost</span>
            <strong>${totalCost.toFixed(2)}</strong>
          </div>
          <button type="button" onClick={() => navigate("/products")}>
            Continue Shopping
          </button>
          <button className="checkout-button" type="button" onClick={checkout}>
            Checkout
          </button>
        </aside>
      </section>
    </main>
  );
}

export default CartItem;
