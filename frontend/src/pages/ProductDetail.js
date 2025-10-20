import React, { useEffect, useState, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import Swal from "sweetalert2";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { ThemeContext } from "../context/ThemeContext";

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const { darkMode, language } = useContext(ThemeContext);
  const navigate = useNavigate();

  const user_id = localStorage.getItem("user_id");

  useEffect(() => {
    setLoading(true);
    fetch(`http://localhost:5000/api/products/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setProduct(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <div className="spinner-border text-danger" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="text-center mt-5">
        <p className="text-danger">
          {language === "ar" ? "المنتج غير موجود." : "Product not found."}
        </p>
      </div>
    );
  }

  // ✅ إضافة المنتج للسلة مع تحقق من تسجيل الدخول و SweetAlert
  const handleAddToCart = async () => {
  if (!user_id) {
    Swal.fire({
      icon: "warning",
      title: language === "ar" ? "مطلوب تسجيل الدخول" : "Login Required",
      text: language === "ar"
        ? "من فضلك سجل الدخول أولاً للمتابعة."
        : "Please login first to continue.",
      confirmButtonText: language === "ar" ? "اذهب لتسجيل الدخول" : "Go to Login",
    }).then((result) => {
      if (result.isConfirmed) navigate("/login");
    });
    return;
  }

  try {
    const res = await axios.post("http://localhost:5000/api/cart/add", {
      user_id,
      product_id: product.id, // ✅ match DB column
      quantity,
    });

    if (res.status === 200) {
      Swal.fire({
        icon: "success",
        title: language === "ar" ? "تمت الإضافة" : "Added to Cart",
        text: language === "ar"
          ? `${quantity} × ${product.name} تمت إضافته إلى السلة.`
          : `${quantity} × ${product.name} has been added to your cart.`,
        timer: 1500,
        showConfirmButton: false,
      });
    }
  } catch (err) {
    console.error("Error adding to cart:", err);
    Swal.fire({
      icon: "error",
      title: language === "ar" ? "خطأ" : "Error",
      text: language === "ar"
        ? "❌ حدث خطأ أثناء إضافة المنتج للسلة"
        : "❌ Failed to add product to cart",
    });
  }
};


  return (
    <div className={darkMode ? "bg-dark text-light" : "bg-light text-dark"}>
      <Header />

      <div className="container mt-5 mb-5">
        <div className="row">
          <div className="col-md-6 text-center mb-4 mb-md-0">
            <img
              src={`http://localhost:5000${product.image_url}`}
              alt={product.name}
              style={{
                width: "100%",
                maxWidth: "400px",
                borderRadius: "12px",
                boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
              }}
            />
          </div>

          <div className="col-md-6 d-flex flex-column justify-content-center">
            <h2 className="fw-bold text-center text-md-start">{product.name}</h2>
            <p className="h4 text-danger mt-2">${Number(product.price).toFixed(2)}</p>
            <p className="mt-3">
              {product.description ||
                (language === "ar" ? "لا يوجد وصف." : "No description available.")}
            </p>

            <div className="d-flex align-items-center mt-3">
              <label className="me-2">{language === "ar" ? "الكمية:" : "Quantity:"}</label>
              <input
                type="number"
                value={quantity}
                onChange={(e) =>
                  setQuantity(Math.max(1, parseInt(e.target.value) || 1))
                }
                min="1"
                className="form-control"
                style={{ width: "100px", marginRight: "15px" }}
              />
              <button className="btn btn-danger" onClick={handleAddToCart}>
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
