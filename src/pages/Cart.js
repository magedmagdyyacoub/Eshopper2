import React, { useContext } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { ThemeContext } from "../context/ThemeContext";
import { CartContext } from "../context/CartContext"; // ✅ استدعاء الـ Context
import { useNavigate } from "react-router-dom";
import "../styles/ProductsPage.css";

const Cart = () => {
  const { darkMode, language } = useContext(ThemeContext);
  const { cart, addToCart, removeFromCart, clearCart } = useContext(CartContext); // ✅ استخدام بيانات السلة الحقيقية
  const navigate = useNavigate();

  // 📦 زيادة الكمية
  const increaseQuantity = (id) => {
    const product = cart.find((item) => item.id === id);
    if (product) addToCart(product);
  };

  // 📦 تقليل الكمية
  const decreaseQuantity = (id) => {
    const product = cart.find((item) => item.id === id);
    if (product && product.quantity > 1) {
      removeFromCart(id);
    }
  };

  // 💰 حساب الإجمالي
  const getSubtotal = () => {
    return cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  };

  // 📸 معالجة الصورة في حال عدم وجودها
  const getImageUrl = (url) => url || "/placeholder.png";

  return (
    <div className={darkMode ? "bg-dark text-light" : "bg-light text-dark"}>
      <Header />

      <div className="container my-5">
        <h2 className="mb-4 text-center">
          {language === "ar" ? "🛒 سلة المشتريات" : "🛒 Shopping Cart"}
        </h2>

        {cart.length === 0 ? (
          <p className="text-center">
            {language === "ar" ? "سلتك فارغة." : "Your cart is empty."}
          </p>
        ) : (
          <>
            <table className="table table-bordered align-middle text-center">
              <thead className={darkMode ? "table-dark" : "table-light"}>
                <tr>
                  <th>{language === "ar" ? "الصورة" : "Image"}</th>
                  <th>{language === "ar" ? "المنتج" : "Product"}</th>
                  <th>{language === "ar" ? "السعر" : "Price"}</th>
                  <th>{language === "ar" ? "الكمية" : "Quantity"}</th>
                  <th>{language === "ar" ? "الإجمالي" : "Total"}</th>
                  <th>{language === "ar" ? "إجراءات" : "Actions"}</th>
                </tr>
              </thead>
              <tbody>
                {cart.map((item) => (
                  <tr key={item.id}>
                    <td>
                      <img
                        src={getImageUrl(item.image)}
                        alt={item.name}
                        style={{
                          width: "70px",
                          height: "70px",
                          objectFit: "cover",
                          borderRadius: "8px",
                        }}
                      />
                    </td>
                    <td>{item.name}</td>
                    <td>${item.price}</td>
                    <td>{item.quantity}</td>
                    <td>${item.price * item.quantity}</td>
                    <td>
                      <button
                        className="btn btn-sm btn-success me-2"
                        onClick={() => increaseQuantity(item.id)}
                      >
                        +
                      </button>
                      <button
                        className="btn btn-sm btn-warning me-2"
                        onClick={() => decreaseQuantity(item.id)}
                      >
                        -
                      </button>
                      <button
                        className="btn btn-sm btn-danger"
                        onClick={() => removeFromCart(item.id)}
                      >
                        {language === "ar" ? "حذف" : "Remove"}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="d-flex justify-content-between align-items-center mt-3">
              <h4>
                {language === "ar"
                  ? `الإجمالي الفرعي: ${getSubtotal()} جنيه`
                  : `Subtotal: $${getSubtotal()}`}
              </h4>
              <div>
                <button
                  className="btn btn-danger me-2"
                  onClick={clearCart}
                >
                  {language === "ar" ? "مسح السلة" : "Clear Cart"}
                </button>
                <button
                  className="btn btn-primary"
                  onClick={() => navigate("/checkout")}
                >
                  {language === "ar"
                    ? "إتمام عملية الشراء"
                    : "Proceed to Checkout"}
                </button>
              </div>
            </div>
          </>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default Cart;
