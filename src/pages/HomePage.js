import React, { useContext, useState } from "react";
import { ProductsContext } from "../context/ProductContext";
import Header from "../components/Header";
import Hero from "../components/Hero";
import Filter from "../components/Filter";
import Products from "../components/Products";
import Coupon from "../components/Coupon";
import LastProducts from "../components/LastProducts";
import Footer from "../components/Footer";
import { ThemeContext } from "../context/ThemeContext";
import "../styles/HomePage.css";

const HomePage = () => {
  const { darkMode } = useContext(ThemeContext);
  const { products, latestProducts } = useContext(ProductsContext);
  const [discount, setDiscount] = useState(0);

  const applyDiscount = (value) => setDiscount(value);

  return (
    <div className={darkMode ? "bg-dark text-light" : "bg-light text-dark"}>
      <Header />
      <Hero backgroundImage="/images/aa.png" />

      <div className="shop-section">
        <div className="sidebar">
          <Filter />
          <Coupon applyDiscount={applyDiscount} />
        </div>

        <div className="products-wrapper">
          <Products
            products={products.map((p) => ({
              ...p,
              price: (p.price - p.price * discount).toFixed(2),
            }))}
          />

          <LastProducts products={latestProducts} />
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default HomePage;
