import { useContext } from "react";
import CartContext from "../CartContext";

function Cart() {
  const {
    cart,
    removeFromCart,
    clearCart,
    popupMessage,
    discountInput,
    setDiscountInput,
    discountPercent,
    discountMessage,
    applyDiscount,
  } = useContext(CartContext);

  const total = cart.reduce((sum, item) => sum + item.price, 0);
  const discountedTotal = total - (total * discountPercent) / 100;

  return (
    <div>
      <h2>Shopping Cart</h2>

      {popupMessage !== "" && (
        <p
          style={{
            background: "#fff3cd",
            border: "1px solid #ffc107",
            padding: "8px 12px",
          }}
        >
          {popupMessage}
        </p>
      )}

      {cart.length === 0 ? (
        <p>Cart is empty</p>
      ) : (
        <>
          {cart.map((item, index) => (
            <div key={index}>
              {item.name} — €{item.price}
              <button onClick={() => removeFromCart(index)}>Remove</button>
            </div>
          ))}
          <button onClick={clearCart}>Clear Cart</button>
        </>
      )}

      <div style={{ marginTop: "12px" }}>
        <h3>Discount Code</h3>
        <input
          type="text"
          placeholder="Enter code e.g. SAVE10"
          value={discountInput}
          onChange={(event) => setDiscountInput(event.target.value)}
        />
        <button onClick={applyDiscount}>Apply</button>
        {discountMessage !== "" && <p>{discountMessage}</p>}
      </div>

      <p>
        <b>Total: €{total}</b>
      </p>

      {discountPercent > 0 && (
        <p>
          <b>After discount: €{discountedTotal.toFixed(2)}</b>
        </p>
      )}
    </div>
  );
}

export default Cart;