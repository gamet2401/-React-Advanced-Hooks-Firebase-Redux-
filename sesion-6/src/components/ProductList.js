import React, { useState, useMemo, useCallback } from "react";
import LikeButton from "./LikeButton";

const ProductList = () => {
  // Generate 1000 products
  const products = useMemo(() => {
    return Array.from({ length: 1000 }, (_, i) => ({
      id: i,
      name: `Product ${i + 1}`,
      price: (Math.random() * 100).toFixed(2),
    }));
  }, []);

  const [filter, setFilter] = useState("");
  const [likes, setLikes] = useState({});

  // Filter products with useMemo
  const filteredProducts = useMemo(() => {
    return products.filter((p) =>
      p.name.toLowerCase().includes(filter.toLowerCase())
    );
  }, [filter, products]);

  // Memoize like handler with useCallback
  const handleLike = useCallback(
    (id) => {
      setLikes((prev) => ({
        ...prev,
        [id]: (prev[id] || 0) + 1,
      }));
    },
    [setLikes]
  );

  return (
    <div>
      <h2>Product List (1000 items)</h2>
      <input
        type="text"
        placeholder="Filter products..."
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
      />
      <div style={{ maxHeight: "400px", overflowY: "scroll", border: "1px solid #ccc", marginTop: "10px" }}>
        {filteredProducts.map((product) => (
          <div key={product.id} style={{ borderBottom: "1px solid #eee", padding: "5px" }}>
            <span>
              {product.name} - ${product.price}
            </span>
            <LikeButton
              count={likes[product.id] || 0}
              onLike={() => handleLike(product.id)}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductList;
