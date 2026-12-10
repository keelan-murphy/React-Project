import { useContext } from "react";
import CartContext from "../CartContext";

function Statistics() {
  const { cart } = useContext(CartContext);

  const totalItems = cart.length;
  const totalValue = cart.reduce((sum, item) => sum + item.price, 0);

  const openWorldCount = cart.filter(
    (item) => item.category === "Open World"
  ).length;
  const actionCount = cart.filter(
    (item) => item.category === "Action"
  ).length;
  const sportsCount = cart.filter(
    (item) => item.category === "Sports"
  ).length;

  return (
    <div>
      <h2>Cart Statistics</h2>
      <p>Total Items: {totalItems}</p>
      <p>Total Value: €{totalValue}</p>
      <p>Open World: {openWorldCount}</p>
      <p>Action: {actionCount}</p>
      <p>Sports: {sportsCount}</p>
    </div>
  );
}

export default Statistics;