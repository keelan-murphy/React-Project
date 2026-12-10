import { useContext } from "react";
import CartContext from "../CartContext";
import "./Product.css";

function Product(props) {
  const { addToCart } = useContext(CartContext);

  return (
    <div className="product-card">
      <img src={props.image} alt={props.name} />
      <h3>{props.name}</h3>
      <p className="price">€{props.price}</p>
      <p className="category">{props.category}</p>
      <p>Stock: {props.stock}</p>

      {props.stock > 0 ? (
        <button onClick={() => addToCart(props)}>Add to Cart</button>
      ) : (
        <p>Out of stock</p>
      )}
    </div>
  );
}

export default Product;