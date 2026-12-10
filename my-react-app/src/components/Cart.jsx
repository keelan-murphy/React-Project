import { useContext } from "react";
import CartContext from "../CartContext";

function Cart() {
  const { cart, removeFromCart, clearCart, popupMessage } =
    useContext(CartContext);

  const total = cart.reduce((sum, item) => sum + item.price, 0);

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

      <p>
        <b>Total: €{total}</b>
      </p>
    </div>
  );
}

export default Cart;