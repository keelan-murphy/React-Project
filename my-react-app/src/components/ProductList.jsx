import { useState } from "react";
import Product from "./Product.jsx";

function ProductList(props) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const filteredProducts = props.products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <div>
      <h2>Products</h2>

      <input
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={(event) => setSearch(event.target.value)}
      />

      <div style={{ marginTop: "10px", marginBottom: "10px" }}>
        <button onClick={() => setCategory("All")}>All</button>{" "}
        <button onClick={() => setCategory("Open World")}>Open World</button>{" "}
        <button onClick={() => setCategory("Action")}>Action</button>{" "}
        <button onClick={() => setCategory("Sports")}>Sports</button>
      </div>

      <div className="product-container">
        {filteredProducts.length === 0 ? (
          <p>No products match your search.</p>
        ) : (
          filteredProducts.map((product) => (
            <Product
              key={product.id}
              id={product.id}
              name={product.name}
              price={product.price}
              category={product.category}
              image={product.image}
              stock={product.stock}
            />
          ))
        )}
      </div>
    </div>
  );
}

export default ProductList;