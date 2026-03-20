import React, { useEffect, useState } from "react";
import "../../styles/products.css";
import virgen from "../../img/virgen.png";
import angel from "../../img/angel.jpeg";
import decoracion from "../../img/adorno2.jpeg";
import adorno from "../../img/adorno.jpeg";

export const Products = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");

  const [products, setProducts] = useState(() => {
    const savedProducts = localStorage.getItem("products");
    return savedProducts
      ? JSON.parse(savedProducts)
      : [
          {
            id: 1,
            name: "Virgen María",
            price: 890,
            image: virgen,
            category: "Religiosos",
            description:
              "Figura religiosa en yeso, delicada y decorativa para el hogar.",
            stock: 8,
            quantity: 1,
            inCart: 0,
            showDetails: false,
          },
          {
            id: 2,
            name: "Ángel decorativo",
            price: 650,
            image: angel,
            category: "Decoración",
            description:
              "Estatuilla en yeso ideal para decoración de espacios interiores.",
            stock: 5,
            quantity: 1,
            inCart: 0,
            showDetails: false,
          },
          {
            id: 3,
            name: "Adorno con vela",
            price: 520,
            image: decoracion,
            category: "Hogar",
            description:
              "Pieza artesanal en yeso para complementar la decoración del hogar.",
            stock: 12,
            quantity: 1,
            inCart: 0,
            showDetails: false,
          },
          {
            id: 4,
            name: "Pieza artesanal",
            price: 740,
            image: adorno,
            category: "Personalizados",
            description:
              "Figura hecha a mano con terminaciones cuidadas y estilo artesanal.",
            stock: 3,
            quantity: 1,
            inCart: 0,
            showDetails: false,
          },
        ];
  });

 useEffect(() => {
  localStorage.setItem("products", JSON.stringify(products));
  window.dispatchEvent(new Event("cartUpdated"));
}, [products]);

  const toggleDetails = (id) => {
    setProducts((prev) =>
      prev.map((product) =>
        product.id === id
          ? { ...product, showDetails: !product.showDetails }
          : product
      )
    );
  };

  const increaseQuantity = (id) => {
    setProducts((prev) =>
      prev.map((product) =>
        product.id === id && product.quantity < product.stock
          ? { ...product, quantity: product.quantity + 1 }
          : product
      )
    );
  };

  const decreaseQuantity = (id) => {
    setProducts((prev) =>
      prev.map((product) =>
        product.id === id && product.quantity > 1
          ? { ...product, quantity: product.quantity - 1 }
          : product
      )
    );
  };

  const addToCart = (id) => {
    setProducts((prev) =>
      prev.map((product) => {
        if (product.id !== id) return product;

        const newInCart = product.inCart + product.quantity;

        if (newInCart > product.stock) {
          return { ...product, inCart: product.stock };
        }

        return {
          ...product,
          inCart: newInCart,
        };
      })
    );
  };

  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.description.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory =
      selectedCategory === "" || product.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="products-page">
      <section className="products-hero">
        <h1>Nuestros productos</h1>
        <p>Descubrí piezas artesanales en yeso hechas con dedicación y detalle.</p>
      </section>

      <section className="products-toolbar">
        <input
          type="text"
          placeholder="Buscar producto..."
          className="search-input"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <select
          className="filter-select"
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
        >
          <option value="">Todas las categorías</option>
          <option value="Religiosos">Religiosos</option>
          <option value="Decoración">Decoración</option>
          <option value="Hogar">Hogar</option>
          <option value="Personalizados">Personalizados</option>
        </select>
      </section>

      <section className="products-grid">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <div className="product-card" key={product.id}>
              <div className="product-image-box">
                <img
                  src={product.image}
                  alt={product.name}
                  className="product-image"
                />
              </div>

              <div className="product-info">
                <span className="product-category">{product.category}</span>
                <h3>{product.name}</h3>
                <p className="product-price">${product.price}</p>

                <div className="product-buttons">
                  <button
                    className="details-btn"
                    onClick={() => toggleDetails(product.id)}
                  >
                    {product.showDetails ? "Ocultar" : "Ver"}
                  </button>

                  <button
                    className="cart-btn"
                    onClick={() => addToCart(product.id)}
                  >
                    Agregar
                  </button>
                </div>

                {product.inCart > 0 && (
                  <p className="cart-count">En carrito: {product.inCart}</p>
                )}

                {product.showDetails && (
                  <div className="product-details">
                    <p className="product-description">{product.description}</p>

                    <div className="quantity-selector">
                      <button onClick={() => decreaseQuantity(product.id)}>
                        -
                      </button>
                      <span>{product.quantity}</span>
                      <button onClick={() => increaseQuantity(product.id)}>
                        +
                      </button>
                    </div>

                    <p className="stock-text">
                      Stock disponible: {product.stock}
                    </p>
                  </div>
                )}
              </div>
            </div>
          ))
        ) : (
          <p className="no-products">No se encontraron productos.</p>
        )}
      </section>
    </div>
  );
};