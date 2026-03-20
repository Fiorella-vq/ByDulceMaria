import React from "react";
import { useNavigate } from "react-router-dom";
import virgen from "../../img/virgen.png";
import adorno from "../../img/adorno.jpeg";
import angel from "../../img/angel.jpeg";
import decoracion from "../../img/adorno2.jpeg";
import "../../styles/home.css";

export const Home = () => {
  const categories = [
    {
      id: 1,
      name: "Virgen María",
      text: "Figuras delicadas y espirituales",
      image: virgen,
    },
    {
      id: 2,
      name: "Santos",
      text: "Estatuillas religiosas",
      image: angel,
    },
    {
      id: 3,
      name: "Decoración",
      text: "Piezas para el hogar",
      image: decoracion,
    },
    {
      id: 4,
      name: "Personalizados",
      text: "Pedidos especiales",
      image: adorno,
    },
  ];

  const navigate = useNavigate();
  
  return (
    <div className="home-page">
      <section className="hero">
        <h1>Arte en yeso para tu hogar</h1>
        <p>Descubrí piezas únicas, delicadas y llenas de significado.</p>
      </section>

      <section className="promo-section">
        <div className="promo-card pink">
          <h2>Nueva colección</h2>
          <p>Descubrí los productos más elegidos</p>
        </div>

        <div className="promo-card purple">
          {/* <div className="promo-card purple" onClick={() => navigate("/about")}></div> */}
          <h2>Sobre ByDulceMaria</h2>
          <p>
            Trabajo artesanal en yeso, creando piezas únicas llenas de
            significado.
          </p>
        </div>
      </section>

      <section className="categories-section">
        <h2>Categorías destacadas</h2>
        <div className="categories-grid">
          {categories.map((category) => (
            <div className="category-card" key={category.id}>
              <img src={category.image} alt={category.name} />
              <div className="category-info">
                <h3>{category.name}</h3>
                <p>{category.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
