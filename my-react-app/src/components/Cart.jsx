import { useContext } from "react";
import CartContext from "../CartContext";

function Cart() {
  const { cart, removeFromCart, clearCart } = useContext(CartContext);
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div>
      <h2>Shopping Cart</h2>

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