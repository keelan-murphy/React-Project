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

  function addToCart(product) {
    setCart([...cart, product]);
  }

  function removeFromCart(index) {
    setCart(cart.filter((_, i) => i !== index));
  }

  function clearCart() {
    setCart([]);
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

  const products = [
    { id: 1, name: "GTA VI", price: 80, category: "Open World", image: "/images/gta.jpg" },
    { id: 2, name: "Red Dead Redemption", price: 60, category: "Open World", image: "/images/rdr.jpg" },
    { id: 3, name: "Ghost of Tsushima", price: 45, category: "Open World", image: "/images/got.jpg" },
    { id: 4, name: "Resident Evil 8", price: 50, category: "Action", image: "/images/re8.jpg" },
    { id: 5, name: "Uncharted", price: 20, category: "Action", image: "/images/uncharted.jpg" },
    { id: 6, name: "Call of Duty", price: 70, category: "Action", image: "/images/cod.jpg" },
    { id: 7, name: "Fifa", price: 10, category: "Sports", image: "/images/fifa.jpg" },
    { id: 8, name: "Mario Kart", price: 60, category: "Sports", image: "/images/mk.jpg" },
    { id: 9, name: "Minecraft", price: 25, category: "Open World", image: "/images/mc.jpg" },
  ];

  return (
    <UserContext.Provider value={user}>
      <CartContext.Provider
        value={{ cart, addToCart, removeFromCart, clearCart, popupMessage }}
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