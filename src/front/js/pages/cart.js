import React, { useEffect, useState } from "react";
import "../../styles/cart.css";

export const Cart = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const savedProducts = localStorage.getItem("products");
    if (savedProducts) {
      setProducts(JSON.parse(savedProducts));
    }
  }, []);

  const updateStorage = (updatedProducts) => {
    setProducts(updatedProducts);
    localStorage.setItem("products", JSON.stringify(updatedProducts));
  };

  const cartItems = products.filter((p) => p.inCart > 0);

  const increase = (id) => {
    const updatedProducts = products.map((p) =>
      p.id === id && p.inCart < p.stock ? { ...p, inCart: p.inCart + 1 } : p
    );
    updateStorage(updatedProducts);
  };

  const decrease = (id) => {
    const updatedProducts = products.map((p) =>
      p.id === id && p.inCart > 1 ? { ...p, inCart: p.inCart - 1 } : p
    );
    updateStorage(updatedProducts);
  };

  const removeItem = (id) => {
    const updatedProducts = products.map((p) =>
      p.id === id ? { ...p, inCart: 0 } : p
    );
    updateStorage(updatedProducts);
  };

  const total = cartItems.reduce(
    (acc, item) => acc + item.price * item.inCart,
    0
  );

  return (
    <div className="cart-page">
      <h1>Tu carrito</h1>

      {cartItems.length === 0 ? (
        <p className="empty">No hay productos en el carrito</p>
      ) : (
        <>
          <div className="cart-list">
            {cartItems.map((item) => (
              <div className="cart-item" key={item.id}>
                <img src={item.image} alt={item.name} />

                <div className="cart-info">
                  <h3>{item.name}</h3>
                  <p>${item.price}</p>

                  <div className="quantity">
                    <button onClick={() => decrease(item.id)}>-</button>
                    <span>{item.inCart}</span>
                    <button onClick={() => increase(item.id)}>+</button>
                  </div>

                  <p>Stock disponible: {item.stock}</p>

                  <button
                    className="remove-btn"
                    onClick={() => removeItem(item.id)}
                  >
                    Eliminar
                  </button>
                </div>

                <div className="subtotal">${item.price * item.inCart}</div>
              </div>
            ))}
          </div>

          <div className="cart-total">
            <h2>Total: ${total}</h2>
            <button className="checkout-btn">Finalizar compra</button>
          </div>
        </>
      )}
    </div>
  );
};