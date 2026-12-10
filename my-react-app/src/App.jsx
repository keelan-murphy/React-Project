import { useEffect, useState } from "react";
import "./App.css";
import CartContext from "./CartContext";
import ProductList from "./components/ProductList.jsx";
import Cart from "./components/Cart.jsx";
import Statistics from "./components/Statistics.jsx";

export default function App() {
  const [cart, setCart] = useState([]);
  const [popupMessage, setPopupMessage] = useState("");

  const [discountInput, setDiscountInput] = useState("");
  const [discountPercent, setDiscountPercent] = useState(0);
  const [discountMessage, setDiscountMessage] = useState("");

  const [products, setProducts] = useState([
    { id: 1, name: "GTA VI", price: 80, category: "Open World", image: "/images/gta.jpg", stock: 5 },
    { id: 2, name: "Red Dead Redemption 2", price: 60, category: "Open World", image: "/images/rdr.jpg", stock: 3 },
    { id: 3, name: "Ghost of Tsushima", price: 45, category: "Open World", image: "/images/got.jpg", stock: 4 },
    { id: 4, name: "Resident Evil Village", price: 50, category: "Action", image: "/images/re8.jpg", stock: 2 },
    { id: 5, name: "Uncharted", price: 20, category: "Action", image: "/images/uncharted.jpg", stock: 6 },
    { id: 6, name: "Call of Duty", price: 70, category: "Action", image: "/images/cod.jpg", stock: 4 },
    { id: 7, name: "FIFA", price: 10, category: "Sports", image: "/images/fifa.jpg", stock: 8 },
    { id: 8, name: "Mario Kart", price: 60, category: "Sports", image: "/images/mk.jpg", stock: 3 },
    { id: 9, name: "Minecraft", price: 25, category: "Open World", image: "/images/mc.jpg", stock: 7 },
  ]);

  function addToCart(product) {
    if (product.stock <= 0) return;

    setCart([...cart, product]);
    setProducts(
      products.map((p) =>
        p.id === product.id ? { ...p, stock: p.stock - 1 } : p
      )
    );
  }

  function removeFromCart(index) {
    const removed = cart[index];
    setCart(cart.filter((_, i) => i !== index));
    setProducts(
      products.map((p) =>
        p.id === removed.id ? { ...p, stock: p.stock + 1 } : p
      )
    );
  }

  function clearCart() {
    setProducts(
      products.map((p) => {
        const removedCount = cart.filter((item) => item.id === p.id).length;
        return { ...p, stock: p.stock + removedCount };
      })
    );
    setCart([]);
    setDiscountPercent(0);
    setDiscountMessage("");
    setDiscountInput("");
  }

  function applyDiscount() {
    if (discountInput.trim().toUpperCase() === "SAVE10") {
      setDiscountPercent(10);
      setDiscountMessage("Discount applied: 10% off");
    } else {
      setDiscountPercent(0);
      setDiscountMessage("Invalid code");
    }
  }

  useEffect(() => {
    document.title = "Cart (" + cart.length + " items)";
  }, [cart]);

  useEffect(() => {
    if (cart.length === 0) {
      setPopupMessage("");
      return;
    }

    setPopupMessage("You now have " + cart.length + " item(s) in your cart");

    const timer = setTimeout(() => {
      setPopupMessage("");
    }, 3500);

    return () => clearTimeout(timer);
  }, [cart]);

  const cartValue = {
    cart,
    addToCart,
    removeFromCart,
    clearCart,
    popupMessage,
    discountInput,
    setDiscountInput,
    discountPercent,
    discountMessage,
    applyDiscount,
  };

  return (
    <CartContext.Provider value={cartValue}>
      <div className="app">
        <h1>Online Game Store</h1>

        <ProductList products={products} />
        <Cart />
        <Statistics />
      </div>
    </CartContext.Provider>
  );
}