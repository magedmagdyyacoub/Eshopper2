import React, { useContext, useState, useEffect } from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import Filter from '../components/Filter';
import Products from '../components/Products';
import Coupon from '../components/Coupon';
import LastProducts from '../components/LastProducts';
import Footer from '../components/Footer';
import { ThemeContext } from '../context/ThemeContext';
import '../styles/HomePage.css';

const HomePage = () => {
  const { darkMode } = useContext(ThemeContext);
  const [discount, setDiscount] = useState(0);
  const [randomProducts, setRandomProducts] = useState([]);
  const [latestProducts, setLatestProducts] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/products/random")
      .then(res => res.json())
      .then(data => setRandomProducts(data))
      .catch(err => console.error(err));

    fetch("http://localhost:5000/api/products/latest")
      .then(res => res.json())
      .then(data => setLatestProducts(data))
      .catch(err => console.error(err));
  }, []);

  const applyDiscount = (value) => {
    setDiscount(value);
  };

  return (
    <div className={darkMode ? 'bg-dark text-light' : 'bg-light text-dark'}>
      <Header />
      <Hero backgroundImage="/images/aa.png" />

      <div className="shop-section">
        {/* العمود الجانبي */}
        <div className="sidebar">
          <Filter />
          <Coupon applyDiscount={applyDiscount} />
        </div>

        {/* العمود الرئيسي */}
        <div className="products-wrapper">
          <Products
            products={randomProducts.map(p => ({
              ...p,
              price: (p.price - p.price * discount).toFixed(2),
              image: `/uploads/products/${p.image_url}`
            }))}
          />

          <LastProducts 
            products={latestProducts.map(p => ({
              ...p,
              image: `/uploads/products/${p.image_url}`
            }))}
          />
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default HomePage;
