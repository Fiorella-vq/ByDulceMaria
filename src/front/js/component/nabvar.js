import React, { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import logo from "../../img/logo1.png";
import "../../styles/home.css";

export const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    const updateCartCount = () => {
      const savedProducts = localStorage.getItem("products");

      if (savedProducts) {
        const products = JSON.parse(savedProducts);

        if (!Array.isArray(products)) {
          setCartCount(0);
          return;
        }

        const total = products
          .filter((p) => p.inCart > 0)
          .reduce((acc, product) => acc + product.inCart, 0);

        setCartCount(total);
      } else {
        setCartCount(0);
      }
    };

    updateCartCount();

    window.addEventListener("storage", updateCartCount);
    window.addEventListener("cartUpdated", updateCartCount);

    return () => {
      window.removeEventListener("storage", updateCartCount);
      window.removeEventListener("cartUpdated", updateCartCount);
    };
  }, [location]);

  return (
    <header className="topbar">
      <div className="logo-container" onClick={() => navigate("/")}>
        <img src={logo} alt="Logo ByDulceMaria" className="logo-img" />
        <span className="logo-text">ByDulceMaria</span>
      </div>

      <nav className="nav-links">
        <span onClick={() => navigate("/")}>Inicio</span>
        <span onClick={() => navigate("/products")}>Productos</span>
        <span onClick={() => navigate("/categories")}>Categorías</span>
        <span onClick={() => navigate("/about")}>Sobre mí</span>
        <span onClick={() => navigate("/contact")}>Contacto</span>

        <span className="cart-icon" onClick={() => navigate("/cart")}>
          <i className="fa fa-shopping-cart"></i>
          {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
        </span>
      </nav>
    </header>
  );
};