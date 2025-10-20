import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import "../styles/Products.css";
import { ThemeContext } from "../context/ThemeContext"; // ✅ عشان اللغة

const Products = ({ products }) => {
  const navigate = useNavigate();
  const { language } = useContext(ThemeContext); // ✅ جبت اللغة من الكونتكست

  const getImageUrl = (url) => {
    if (!url) return "/placeholder.png";
    return `http://localhost:5000${url}`;
  };

  // ✅ دالة التحقق من تسجيل الدخول
  const handleProtectedAction = (action) => {
    const token = localStorage.getItem("token");
    if (!token) {
      Swal.fire({
        icon: "warning",
        title: language === "ar" ? "مطلوب تسجيل الدخول" : "Login Required",
        text:
          language === "ar"
            ? "من فضلك سجل الدخول أولاً للمتابعة."
            : "Please login first to continue.",
        confirmButtonText: language === "ar" ? "اذهب لتسجيل الدخول" : "Go to Login",
      }).then((result) => {
        if (result.isConfirmed) {
          navigate("/login");
        }
      });
    } else {
      action();
    }
  };

  // ✅ تفاصيل المنتج
  const goToDetails = (id) => {
    navigate(`/product/${id}`);
  };

  // ✅ إضافة للسلة
// ✅ إضافة للسلة
const addToCart = async (product) => {
  handleProtectedAction(async () => {
    try {
      const userId = localStorage.getItem("user_id"); // ✅ خزن الـ user_id بعد اللوجين
      if (!userId) {
        Swal.fire({
          icon: "error",
          title: language === "ar" ? "خطأ" : "Error",
          text:
            language === "ar"
              ? "لا يوجد مستخدم مسجل"
              : "No logged in user found",
        });
        return;
      }

    const res = await fetch("http://localhost:5000/api/cart/add", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    user_id: userId,
    product_id: product.id,
    quantity: 1,
  }),
});


      const data = await res.json();

      if (res.ok) {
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
      } else {
        Swal.fire({
          icon: "error",
          title: language === "ar" ? "خطأ" : "Error",
          text: data.error || "Something went wrong",
        });
      }
    } catch (err) {
      console.error("Error adding to cart:", err);
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Failed to add to cart",
      });
    }
  });
};


  return (
    <div className="products-section">
      <h2 className="products-title">
        {language === "ar" ? "المنتجات" : "Products"}
      </h2>
      <div className="products-grid">
        {products.map((product, index) => (
          <div key={index} className="product-card">
            <div className="image-container">
              <img src={getImageUrl(product.image_url)} alt={product.name} />
              <div className="overlay">
                <button
                  className="btn-cart"
                  onClick={() => addToCart(product)}
                >
                  {language === "ar" ? "أضف للسلة" : "Add to Cart"}
                </button>
                <button
                  className="btn-details"
                  onClick={() => goToDetails(product.id)}
                >
                  {language === "ar" ? "التفاصيل" : "Details"}
                </button>
              </div>
            </div>
            <h3 className="product-name">{product.name}</h3>
            <p>${product.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;
