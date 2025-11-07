import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { ThemeContext } from "../context/ThemeContext";
import { CartContext } from "../context/CartContext";
import "../styles/LastProducts.css";

const Products = ({ products }) => {
  const navigate = useNavigate();
  const { language, darkMode } = useContext(ThemeContext);
  const { addToCart } = useContext(CartContext);

  const getImageUrl = (url) => url || "/placeholder.png";

  const handleAddToCart = (product) => {
    addToCart(product);
    Swal.fire({
      icon: "success",
      title: language === "ar" ? "تمت الإضافة" : "Added to Cart",
      text:
        language === "ar"
          ? `${product.name} تمت إضافته إلى السلة.`
          : `${product.name} has been added to your cart.`,
      timer: 1500,
      showConfirmButton: false,
    });
  };

  const goToDetails = (product) => {
    navigate(`/product/${product.id}`, { state: { product } });
  };

  return (
    <div className={darkMode ? "last-products dark" : "last-products light"}>
      <h2>{language === "ar" ? "المنتجات الشائعة" : "Trendy Products"}</h2>
      <div className="products-grid">
        {products.map((product) => (
          <div key={product.id} className="product-card">
            <div className="image-container">
              <img src={getImageUrl(product.image)} alt={product.name} />
              <div className="overlay">
                <button className="btn-cart" onClick={() => handleAddToCart(product)}>
                  {language === "ar" ? "أضف للسلة" : "Add to Cart"}
                </button>
                <button className="btn-details" onClick={() => goToDetails(product)}>
                  {language === "ar" ? "التفاصيل" : "Details"}
                </button>
              </div>
            </div>
            <h3>{product.name}</h3>
            <p>${product.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;
