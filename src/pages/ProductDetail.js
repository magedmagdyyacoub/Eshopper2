import React, { useEffect, useState, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { useLocation } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { ThemeContext } from "../context/ThemeContext";

const ProductDetail = () => {
  const location = useLocation();
  const { product } = location.state || {}; // المنتج المرسل من الصفحة السابقة
  const [quantity, setQuantity] = useState(1);
  const { darkMode, language } = useContext(ThemeContext);

  if (!product) {
    return (
      <div className="text-center mt-5">
        <p className="text-danger">
          {language === "ar" ? "المنتج غير موجود." : "Product not found."}
        </p>
      </div>
    );
  }

  const handleAddToCart = () => {
    Swal.fire({
      icon: "success",
      title: language === "ar" ? "تمت الإضافة" : "Added to Cart",
      text:
        language === "ar"
          ? `${quantity} × ${product.name} تمت إضافته إلى السلة.`
          : `${quantity} × ${product.name} has been added to your cart.`,
      timer: 1500,
      showConfirmButton: false,
    });
  };

  return (
    <div className={darkMode ? "bg-dark text-light" : "bg-light text-dark"}>
      <Header />
      <div className="container mt-5 mb-5">
        <div className="row align-items-center">
          <div className="col-md-6 mb-4 mb-md-0 text-center">
            <img
              src={product.image || "/images/placeholder.png"}
              alt={product.name}
              style={{
                width: "100%",
                maxWidth: "400px",
                borderRadius: "12px",
                boxShadow: "0 6px 16px rgba(0,0,0,0.2)",
                objectFit: "cover",
                 marginTop: "40px",
              }}
            />
          </div>

          <div className="col-md-6 d-flex flex-column justify-content-center">
            <h2 className="fw-bold">{product.name}</h2>
            <p className="h4 text-danger mt-2">${Number(product.price).toFixed(2)}</p>
            <p className="mt-3">
              {product.description || (language === "ar" ? "لا يوجد وصف." : "No description available.")}
            </p>

            <div className="d-flex align-items-center mt-4 flex-wrap">
              <label className="me-2 mb-2">{language === "ar" ? "الكمية:" : "Quantity:"}</label>
              <input
                type="number"
                value={quantity}
                min={1}
                max={99}
                onChange={(e) =>
                  setQuantity(Math.max(1, Math.min(99, parseInt(e.target.value) || 1)))
                }
                className="form-control me-3 mb-2"
                style={{ width: "100px" }}
              />
              <button className="btn btn-danger mb-2" onClick={handleAddToCart}>
                {language === "ar" ? "أضف للسلة" : "Add to Cart"}
              </button>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};


export default ProductDetail;
