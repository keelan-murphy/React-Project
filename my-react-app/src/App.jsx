import React from "react";
import { createContext, useContext, useState, useEffect } from "react";
import ProductList from "./components/ProductList.jsx";
import Cart from "./components/Cart.jsx";
import Statistics from "./components/Statistics.jsx";
import CartContext from "./CartContext";
import "./components/Product.css";
import "./App.css";

const UserContext = createContext();

function UserGreeting() {
  const user = useContext(UserContext);
  return (
    <div style={{ border: "1px solid red", padding: "10px" }}>
      <h3>Welcome back, {user}!</h3>
    </div>
  );
}

function Navbar() {
  return (
    <div style={{ border: "1px solid blue", padding: "10px" }}>
      <h2>Navbar</h2>
      <p>Home | Products | Cart</p>
      <UserGreeting />
    </div>
  );
}

function Header({ user }) {
  return (
    <header className="site-header">
      <div>
        <h2>Game Store</h2>
        <Navbar />
      </div>
    </header>
  );
}

export default function App() {
  const user = "Keelan";

  const [cart, setCart] = useState([]);
  const [popupMessage, setPopupMessage] = useState("");

  // Discount extras
  const [discountInput, setDiscountInput] = useState("");
  const [discountPercent, setDiscountPercent] = useState(0);
  const [discountMessage, setDiscountMessage] = useState("");

  const [products, setProducts] = useState([
    { id: 1, name: "GTA VI", price: 80, category: "Open World", image: "/images/gta.jpg", stock: 5 },
    { id: 2, name: "Red Dead Redemption", price: 60, category: "Open World", image: "/images/rdr.jpg", stock: 4 },
    { id: 3, name: "Ghost of Tsushima", price: 45, category: "Open World", image: "/images/got.jpg", stock: 6 },
    { id: 4, name: "Resident Evil 8", price: 50, category: "Action", image: "/images/re8.jpg", stock: 3 },
    { id: 5, name: "Uncharted", price: 20, category: "Action", image: "/images/uncharted.jpg", stock: 8 },
    { id: 6, name: "Call of Duty", price: 70, category: "Action", image: "/images/cod.jpg", stock: 5 },
    { id: 7, name: "Fifa", price: 10, category: "Sports", image: "/images/fifa.jpg", stock: 7 },
    { id: 8, name: "Mario Kart", price: 60, category: "Sports", image: "/images/mk.jpg", stock: 4 },
    { id: 9, name: "Minecraft", price: 25, category: "Open World", image: "/images/mc.jpg", stock: 10 },
  ]);

  function addToCart(product) {
    if (product.stock <= 0) {
      return;
    }

    setCart([...cart, product]);

    setProducts(
      products.map((p) =>
        p.id === product.id ? { ...p, stock: p.stock - 1 } : p
      )
    );
  }

  function removeFromCart(index) {
    setCart(cart.filter((_, i) => i !== index));
  }

  function clearCart() {
    setCart([]);
  }

  function applyDiscount() {
    if (discountInput.trim().toUpperCase() === "SAVE10") {
      setDiscountPercent(10);
      setDiscountMessage("Discount applied: 10% off");
    } else {
      setDiscountPercent(0);
      setDiscountMessage("Invalid discount code");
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

  return (
    <UserContext.Provider value={user}>
      <CartContext.Provider
        value={{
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
        }}
      >
        <div className="app">
          <h1>Online Store ( for {user}!!)</h1>
          <Header user={user} />

          <hr />

          <ProductList products={products} />

          <hr />

          <Cart />

          <hr />

          <Statistics />
        </div>
      </CartContext.Provider>
    </UserContext.Provider>
  );
}