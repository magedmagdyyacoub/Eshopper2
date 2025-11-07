import React, { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import "../styles/LastProducts.css";

const LastProducts = ({ products }) => {
  const { language, darkMode } = useContext(ThemeContext);
  const { addToCart } = useContext(CartContext);
  const navigate = useNavigate();

  const getImageUrl = (url) => url || "/placeholder.png";

  // 🛒 إضافة المنتج للسلة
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

  // 📄 الذهاب لصفحة التفاصيل
  const goToDetails = (product) => {
    navigate(`/product/${product.id}`, { state: { product } });
  };

  return (
    <div className={darkMode ? "last-products dark" : "last-products light"}>
      <h2>{language === "ar" ? "أحدث المنتجات" : "Last Products"}</h2>

      <div className="products-grid">
        {products.map((p) => (
          <div key={p.id} className="product-card">
            <div className="image-container">
              <img src={getImageUrl(p.image)} alt={p.name} />
              <div className="overlay">
                <button
                  className="btn-cart"
                  onClick={() => handleAddToCart(p)} // ✅ هنا التعديل
                >
                  {language === "ar" ? "أضف للسلة" : "Add to Cart"}
                </button>
                <button
                  className="btn-details"
                  onClick={() => goToDetails(p)}
                >
                  {language === "ar" ? "التفاصيل" : "Details"}
                </button>
              </div>
            </div>
            <h3>{p.name}</h3>
            <p>${p.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LastProducts;
